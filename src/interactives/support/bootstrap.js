// Bootstrap 4's own scripts: menus, dialogs, tips and sections that open.
// Import it from the script of an interactive whose markup uses `data-toggle`,
// or that calls one, such as `.modal()`.

import $ from "jquery";
import "bootstrap";

// Tips go at the end of the page unless told otherwise, where the styles, which
// apply only inside an interactive, wouldn't reach them.
$.fn.tooltip.Constructor.prototype._getContainer = function getContainer() {
    return $(this.element).closest(".interactive");
};
