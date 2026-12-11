import { Link } from 'react-router';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/react/breadcrumb';
import { DfIcon } from '@design-factory/react/icon';

export default function BreadcrumbIcons() {
  return (
    <div id="container" style={{ padding: '10px', display: 'inline-block' }}>
      <DfBreadcrumb aria-label="Breadcrumb">
        <DfBreadcrumbItem>
          <DfBreadcrumbLink render={<Link to="/level1" />}>
            <DfIcon className="fa-light fa-home" />
            Level 1
          </DfBreadcrumbLink>
        </DfBreadcrumbItem>
        <DfBreadcrumbItem>
          <DfBreadcrumbLink render={<Link to="/level2" />}>
            <DfIcon className="fa-light fa-home" />
            Level 2
          </DfBreadcrumbLink>
        </DfBreadcrumbItem>
        <DfBreadcrumbItem>
          <DfIcon className="fa-light fa-home" />
          Current page
        </DfBreadcrumbItem>
      </DfBreadcrumb>
    </div>
  );
}
