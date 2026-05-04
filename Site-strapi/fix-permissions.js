/**
 * Fix: Enable all actualite translated fields for the Public role
 * Usage: node fix-permissions.js <admin_email> <admin_password>
 */

const email = process.argv[2];
const password = process.argv[3];

if (!email || !password) {
  console.error('Usage: node fix-permissions.js <email> <password>');
  process.exit(1);
}

const BASE = 'http://localhost:1337';

async function main() {
  // 1. Login as admin
  console.log('🔑 Logging in...');
  const loginRes = await fetch(`${BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!loginRes.ok) {
    console.error('❌ Login failed:', await loginRes.text());
    process.exit(1);
  }
  const { data: { token } } = await loginRes.json();
  console.log('✅ Logged in');

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };

  // 2. Get all roles from users-permissions plugin
  console.log('📋 Fetching roles...');
  const rolesRes = await fetch(`${BASE}/admin/users-permissions/roles`, { headers });
  const rolesData = await rolesRes.json();
  console.log('Roles:', JSON.stringify(rolesData?.data?.roles?.map(r => ({ id: r.id, name: r.name, type: r.type })), null, 2));

  const publicRole = rolesData?.data?.roles?.find(r => r.type === 'public');
  if (!publicRole) {
    console.error('❌ Public role not found');
    process.exit(1);
  }
  console.log(`✅ Public role ID: ${publicRole.id}`);

  // 3. Get current permissions of Public role
  const roleRes = await fetch(`${BASE}/admin/users-permissions/roles/${publicRole.id}`, { headers });
  const roleData = await roleRes.json();
  
  // 4. Find actualite permissions
  const permissions = roleData?.data?.permissions;
  console.log('\n📌 Current actualite permissions:');
  const actualitePerms = permissions?.['api::actualite.actualite'];
  console.log(JSON.stringify(actualitePerms, null, 2));

  // 5. Enable find and findOne for actualite
  if (!actualitePerms) {
    console.log('⚠️  No actualite permissions found, building from scratch...');
  }

  // Build updated permissions - keep all existing, ensure actualite find/findOne enabled
  const updatedPermissions = {
    ...permissions,
    'api::actualite.actualite': {
      controllers: {
        actualite: {
          find: { enabled: true },
          findOne: { enabled: true },
        },
      },
    },
  };

  // 6. Update the role
  console.log('\n🔧 Updating Public role permissions...');
  const updateRes = await fetch(`${BASE}/admin/users-permissions/roles/${publicRole.id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      name: publicRole.name,
      description: publicRole.description,
      permissions: updatedPermissions,
    }),
  });

  if (!updateRes.ok) {
    const err = await updateRes.text();
    console.error('❌ Update failed:', err);
    process.exit(1);
  }

  console.log('✅ Permissions updated!');

  // 7. Verify - test the public API
  console.log('\n🔍 Verifying API...');
  const testRes = await fetch(`${BASE}/api/actualites?pagination[pageSize]=1`);
  const testData = await testRes.json();
  const item = testData?.data?.[0];
  if (item) {
    console.log('✅ API works! Sample item:');
    console.log(`  Titre: ${item.Titre}`);
    console.log(`  Titre_en: ${item.Titre_en}`);
    console.log(`  Titre_es: ${item.Titre_es}`);
    if (item.Titre_en) {
      console.log('\n🎉 Translations are accessible!');
    } else {
      console.log('\n⚠️  Titre_en still undefined - the issue may be elsewhere');
    }
  }
}

main().catch(console.error);
