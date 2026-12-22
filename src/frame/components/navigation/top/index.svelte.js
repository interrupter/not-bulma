import Menu from "../menu.svelte.js";
import UINavbar from "../../../../elements/navigation/ui.navbar.svelte";
import { mount } from "svelte";

const TYPE = "top";

/** @typedef MenuProperties
 *  @prop   {string}    id
 *  @prop   {boolean}   active
 *  @prop   {Array<object>}    items
 *  @prop   {string}    root
 *  @prop   {function}  navigate
 *  @prop   {object}    brand
 *  @prop   {boolean}   burger
 *  @prop   {boolean}   burgerControlsSidemenu
 *  @prop   {string}    class
 *  @prop   {function}  onclick
 *  
 **/


const MENU_PROPS = $state({});

class notTopMenu extends Menu {
    static menuProps = MENU_PROPS;
    static DEFAULT = {
        section: "any",
        sectionTitle: "Меню",
        priority: 0,
        //link, button, dropdown, component
        type: "link",
        place: "main",
    };

    static options = {
        brand: false,
        type: TYPE,
        items: [],
        sections: [],
        targetSelector: `#${TYPE}-menu`,
        root: "/",
        directNavigation: false,
        navigate: (urls) => {
            this.hide();
            if (!this.isDirectNavigation() && this.app) {
                let func = this.app.getWorking("router");
                if (func) {
                    return func.navigate(urls.short);
                }
            }
            document.location.assign(urls.full);
        },
    };

    static initMenuProps() {
        this.menuProps.id = this.getOptions()?.id; 
        this.menuProps.active = this.getOptions()?.active; 
        this.menuProps.items = this.menuStructure;
        this.menuProps.root = this.getOptions()?.root;
        this.menuProps.navigate = this.getOptions()?.navigate;
        this.menuProps.brand = this.getOptions()?.brand; 
        this.menuProps.burger = this.getOptions()?.burger;        
        this.menuProps.burgerControlsSidemenu = this.getOptions()?.burgerControlsSidemenu;
        this.menuProps.class = this.getOptions()?.class;
        this.menuProps.onclick = this.getOptions()?.onclick;
        this.menuProps.url = this.getCurrentUrl();
    }

    static render(app) {
        if (app) {
            this.setApp(app);
        }        
        if (!this.menu) {
            this.prepareData();
            this.initMenuProps();
            const target = document.querySelector(
                this.getOptions().targetSelector
            );
            if (!target) {
                return;
            }
            const frag = document.createDocumentFragment();
            this.menu = mount(UINavbar, {
                target: frag,
                props: this.menuProps,
            });
            target.replaceWith(frag);
            this.interval = setInterval(
                this.updateMenuActiveItem.bind(this),
                notTopMenu.INTERVAL_UPDATE_ACTIVE_ITEM
            );
        }
    }

    static getCurrentUrl(){
        return window.location.toString();
    }

    static updateMenuActiveItem() {        
        this.menuProps.url = this.getCurrentUrl();
    }

    static toggle() {
        this.menuProps.active = !this.menuProps.active;
    }

    static hide() {        
        this.menuProps.active = false;
    }

    static show() {        
        this.menuProps.active = true;
    }

    static setBurgerState(menuClosed) {
        this.menuProps.menuClosed = menuClosed;
    }
}

export default notTopMenu;
