import { Link } from 'react-router';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/react/breadcrumb';

export function BasicTrail() {
  return (
    <DfBreadcrumb aria-label="Breadcrumb">
      <DfBreadcrumbItem>
        <DfBreadcrumbLink render={<Link to="/level1" />}>Level 1</DfBreadcrumbLink>
      </DfBreadcrumbItem>
      <DfBreadcrumbItem>
        <DfBreadcrumbLink render={<Link to="/level2" />}>Level 2</DfBreadcrumbLink>
      </DfBreadcrumbItem>
      <DfBreadcrumbItem>Current page</DfBreadcrumbItem>
    </DfBreadcrumb>
  );
}
