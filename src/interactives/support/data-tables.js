// DataTables, with the button that saves a table as a file
import $ from "jquery";
import dataTables from "datatables.net";
import buttons from "datatables.net-buttons";
import html5Buttons from "datatables.net-buttons/js/buttons.html5";

for (const install of [dataTables, buttons, html5Buttons]) install(window, $);
