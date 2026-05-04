// Simple Layout component for backward compatibility
// Note: The sidebar is now in the root layout, so this just wraps children
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return <>{children}</>;
};

export default Layout;