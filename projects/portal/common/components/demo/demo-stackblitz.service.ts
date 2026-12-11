import { Service, signal } from '@angular/core';

@Service()
export class DemoStackblitzService {
  /**
   * Controls whether the Stackblitz integration is enabled.
   */
  readonly enabled = signal(false);
  /**
   * Folder where the Stackblitz asset files are located.
   */
  assetFolder = 'assets/stackblitz';
  /**
   * List of root files required for Stackblitz projects.
   */
  rootFiles = ['main.ts', 'index.html', 'angular.json', 'tsconfig.json', 'package.json', 'package-lock.json'];

  /**
   * Fetches a file from the asset folder.
   *
   * @param fileName file name
   * @returns
   */
  private async getFile(fileName: string): Promise<{ name: string; code: string }> {
    const response = await fetch(`${this.assetFolder}/${fileName}`);
    const code = await response.text();
    return { name: fileName, code };
  }

  /**
   * Opens a Stackblitz project with the provided component details and files.
   *
   * @param componentName the component name, for example Alert
   * @param title the title of the demo
   * @param mainImport describes the main component to import and bootstrap
   * @param files the list of demo source files to include in the project
   * @param includePreface whether to include the preface in the main html
   */
  async openStackblitz(
    componentName: string,
    title: string,
    mainImport: { name?: string; path: string; tag: string },
    files: { name: string; code: string }[],
    includePreface: boolean
  ) {
    let sdk;
    try {
      // @stackblitz/sdk is an optional peer dependency, so we need to dynamically import it to avoid errors when it's not installed
      sdk = (await import('@stackblitz/sdk')).default;
    } catch {
      throw new Error('@stackblitz/sdk is not installed.');
    }

    const stackblitzRootFiles = await Promise.all(this.rootFiles.map((fileName) => this.getFile(fileName)));

    const needsRouter = files.some((file) => file.code.includes('@angular/router') || file.code.includes('linkPath'));
    const includesChildRoutes = files.some((file) => file.code.includes("export { childRoutes } from './routes';"));

    sdk.openProject(
      {
        title: `Design Factory ${componentName}: ${title} example`,
        description: `An example showcasing the Design Factory Design System ${componentName}. Visit https://design-factory.amadeus.net/ for more information.`,
        template: 'node',
        files: Object.fromEntries(
          files
            .map((file) => [`src/${file.name}`, file.code])
            .concat(
              stackblitzRootFiles.map((file) => [
                file.name,
                file.code
                  .replace(
                    '/* BOOTSTRAP-IMPORT */',
                    `import ${mainImport.name ? `{ ${mainImport.name} as DemoComponent }` : 'DemoComponent'} from './src/${mainImport.path}';` +
                      (needsRouter ? `\nimport { provideRouter } from '@angular/router';` : '') +
                      (includesChildRoutes ? `\nimport { childRoutes } from './src/${mainImport.path}';` : '')
                  )
                  .replace(
                    '<!-- MAIN-HTML -->',
                    includePreface
                      ? `
  <div class="container-fluid">
    <p>
      This is a demo showcasing <strong>Design Factory ${componentName}</strong>.<br />
      Visit <a href="https://design-factory.amadeus.net/" target="_blank">https://design-factory.amadeus.net/</a> for more information.
    </p>
    <hr />
    <${mainImport.tag}></${mainImport.tag}>
  </div>`
                      : `<${mainImport.tag}></${mainImport.tag}>`
                  )
                  .replace('<!-- COMPONENT-NAME -->', componentName)
                  .replace(
                    '/* ENV-PROVIDERS */',
                    needsRouter ? `, provideRouter([${includesChildRoutes ? '...childRoutes' : ''}])` : ''
                  )
              ])
            )
        )
      },
      {
        openFile: files.map((file) => `src/${file.name}`).join(',')
      }
    );
  }
}
