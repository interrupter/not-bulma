//import 'babel-polyfill/dist/polyfill';

/*
  Common functions
*/
import notCommon from "./common.js";

/*
  framework wide parser for data access
*/
import notPath from "not-path";

import notRouter from "./router.js";

import * as notAPI from "./api";
import * as notStores from "./stores";
/*
  basic event handlers and core data modifiers
*/
import notBase from "./base.js";

import { COMPONENTS, FIELDS, VARIANTS } from "./LIB.js";

import UIAdapterSvelte from "./ui.adapter.svelte.js";
/*
  application main infrastructure setter
*/
import notApp from "./app.js";
/*
  user controllers
*/
import notController from "./controller.js";
import notRecord from "./record.js"; //  wrapper for data with server live interactions
import notInterface from "./interface.js"; //  wrapper for data with server live interactions

import {
    notTable,
    UIForm,
    notForm,
    notFormSet,
    notFormRules,
    notFormUtils,
    notFormHelpers,
    notBreadcrumbs,
    notTopMenu,
    notSideMenu,
} from "./components";

import createCRUDActionUIView from "./crud/create.crud.action.ui.view.js";
import createCRUDActionUIUpdate from "./crud/create.crud.action.ui.update.js";
import notCRUD from "./crud/controller.crud.svelte.js";
import notCRUDRouter from "./crud/router.js";
import notCRUDRouterPlain from "./crud/router.plain.js";
import notCRUDRouterSwitch from "./crud/router.switch.js";
import notServiceModelSearch from "./crud/search.service.js";

export {
    COMPONENTS,
    FIELDS,
    UIForm,
    VARIANTS,
    createCRUDActionUIView,
    createCRUDActionUIUpdate,
    notAPI,
    notApp,
    notBase,
    notBreadcrumbs,
    notCRUD,
    notCommon,
    notController,
    notForm,
    notFormSet,
    notFormUtils,
    notFormHelpers,
    notFormRules,
    notInterface,
    notPath,
    notRecord,
    notRouter,
    notCRUDRouter,
    notCRUDRouterPlain,
    notCRUDRouterSwitch,
    notServiceModelSearch,
    notSideMenu,
    notStores,
    notTable,
    notTopMenu,
    UIAdapterSvelte
};
