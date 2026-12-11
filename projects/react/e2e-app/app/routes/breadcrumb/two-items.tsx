import { Link } from 'react-router';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/react/breadcrumb';

export default function BreadcrumbTwoItems() {
  return (
    <div id="container" style={{ padding: '10px', display: 'inline-block' }}>
      <DfBreadcrumb aria-label="Breadcrumb">
        <DfBreadcrumbItem>
          <DfBreadcrumbLink render={<Link to="/level1" />}>Level 1</DfBreadcrumbLink>
        </DfBreadcrumbItem>
        <DfBreadcrumbItem>Current page</DfBreadcrumbItem>
      </DfBreadcrumb>
    </div>
  );
}
