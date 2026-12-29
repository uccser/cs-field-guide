import $ from "jquery";
import { gettext } from "../support/i18n";

$(document).ready(function () {
    $("#interactive-no-help").click(function () {
        alert(gettext("Error: No help available!"));
    });
});
