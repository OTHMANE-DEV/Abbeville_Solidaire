import type { Core } from '@strapi/strapi';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    try {
      console.log('🔧 Setting up Strapi configuration...');
      
      // Wait for the database to be ready
      await strapi.db.connection.raw('SELECT 1');
      
      // Always ensure the standard admin user exists with known credentials
      const standardAdminEmail = process.env.DEFAULT_ADMIN_EMAIL || 'admin@abbevillesolidaire.fr';
      
      let adminUser = await strapi.db.query('admin::user').findOne({
        where: { email: standardAdminEmail },
        populate: ['roles'],
      });

      const superAdminRole = await strapi.db.query('admin::role').findOne({
        where: { code: 'strapi-super-admin' },
      });

      if (!adminUser && superAdminRole) {
        // Create the standard admin user
        console.log('👤 Creating standard admin user...');
        
        const standardAdmin = {
          username: process.env.DEFAULT_ADMIN_USERNAME || 'admin',
          email: standardAdminEmail,
          firstname: process.env.DEFAULT_ADMIN_FIRSTNAME || 'Admin',
          lastname: process.env.DEFAULT_ADMIN_LASTNAME || 'Abbeville Solidaire',
          password: await strapi.admin.services.auth.hashPassword(
            process.env.DEFAULT_ADMIN_PASSWORD || 'AdminAbbeville2025!'
          ),
          isActive: true,
          blocked: false,
          preferedLanguage: 'fr',
        };

        adminUser = await strapi.db.query('admin::user').create({
          data: {
            ...standardAdmin,
            roles: [superAdminRole.id],
          },
          populate: ['roles'],
        });

        console.log(`✅ Standard admin user created: ${adminUser.email}`);
        console.log(`📧 Email: ${standardAdminEmail}`);
        console.log(`🔑 Password: ${process.env.DEFAULT_ADMIN_PASSWORD || 'AdminAbbeville2025!'}`);
      } else if (adminUser) {
        // Update existing admin user password to ensure everyone has the same credentials
        const newPassword = await strapi.admin.services.auth.hashPassword(
          process.env.DEFAULT_ADMIN_PASSWORD || 'AdminAbbeville2025!'
        );
        
        await strapi.db.query('admin::user').update({
          where: { id: adminUser.id },
          data: { 
            password: newPassword,
            isActive: true,
            blocked: false,
          },
        });

        console.log(`✅ Standard admin user updated: ${standardAdminEmail}`);
        console.log(`📧 Email: ${standardAdminEmail}`);
        console.log(`🔑 Password: ${process.env.DEFAULT_ADMIN_PASSWORD || 'AdminAbbeville2025!'}`);
      }

      // Configure public API permissions
      const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
        where: { type: 'public' },
      });

      if (!publicRole) {
        console.log('❌ Public role not found');
        return;
      }

      console.log('✅ Public role found:', publicRole.id);

      // List of API actions to enable for public access
      const apiActions = [
        'api::actualite.actualite.find',
        'api::actualite.actualite.findOne',
        'api::alerte.alerte.find',
        'api::alerte.alerte.findOne'
      ];

      for (const action of apiActions) {
        // Check if permission exists
        let permission = await strapi.db.query('plugin::users-permissions.permission').findOne({
          where: {
            role: publicRole.id,
            action: action,
          },
        });

        if (permission) {
          // Update existing permission
          await strapi.db.query('plugin::users-permissions.permission').update({
            where: { id: permission.id },
            data: { enabled: true },
          });
          console.log(`✅ Updated permission: ${action}`);
        } else {
          // Create new permission
          await strapi.db.query('plugin::users-permissions.permission').create({
            data: {
              role: publicRole.id,
              action: action,
              enabled: true,
            },
          });
          console.log(`✅ Created permission: ${action}`);
        }
      }

      console.log('🎉 Strapi configuration completed successfully');
    } catch (error) {
      console.error('❌ Error during bootstrap:', error);
    }
  },
};
