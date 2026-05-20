/* -----------------------------------------------------------------------------
 | Data4Now JupyterLab Theme
 | Registers the light + dark theme variants with JupyterLab's ThemeManager.
 |---------------------------------------------------------------------------*/

import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';

import { IThemeManager } from '@jupyterlab/apputils';

const PLUGIN_ID = 'jupyterlab-d4n-theme:plugin';

const plugin: JupyterFrontEndPlugin<void> = {
  id: PLUGIN_ID,
  description: 'Data4Now brand theme for JupyterLab (light + dark).',
  requires: [IThemeManager],
  autoStart: true,
  activate: (_app: JupyterFrontEnd, manager: IThemeManager) => {
    const lightStyle = 'jupyterlab-d4n-theme/index.css';
    const darkStyle = 'jupyterlab-d4n-theme/index-dark.css';

    manager.register({
      name: 'Data4Now',
      isLight: true,
      load: () => manager.loadCSS(lightStyle),
      unload: () => Promise.resolve(undefined)
    });

    manager.register({
      name: 'Data4Now Dark',
      isLight: false,
      load: () => manager.loadCSS(darkStyle),
      unload: () => Promise.resolve(undefined)
    });
  }
};

export default plugin;
