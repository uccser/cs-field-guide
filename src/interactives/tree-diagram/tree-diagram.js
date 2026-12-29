import $ from "jquery";
import basicParseTree from "./configs/basic-parse-tree.json";
import mathematicalExpression from "./configs/mathematical-expression.json";
import "./third-party/treant-globals.js";
import "./third-party/Treant.js";
import { getUrlParameter } from "../support/parameters";

// shared by the functions below
let diagram;

/**
 * A script for displaying tree diagrams.
 */

/**
 * The configuration of diagrams.
 * @type {number}
 */
let configs = {
    "basic-parse-tree": basicParseTree,
    "mathematical-expression": mathematicalExpression,
};

$(document).ready(function () {
    var configName = getUrlParameter("config");
    var config = configs[configName];
    if (config) {
        diagram = new window.Treant(config);
    } else {
        var element = document.getElementById("tree-diagram");
        element.textContent = "ERROR: Invalid config name";
        element.classList.add("error");
    }
});
