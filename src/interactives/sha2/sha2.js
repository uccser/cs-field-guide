import $ from "jquery";
import SHA256 from "crypto-js/sha256";
import Hex from "crypto-js/enc-hex";

/*
 * decaffeinate suggestions:
 * DS102: Remove unnecessary code created because of implicit returns
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/master/docs/suggestions.md
 */

$("#interactive-sha2-button").click(function () {
    // Hopefully the logic is self-explanatory
    const text = $("#interactive-sha2-plaintext").val();
    // Base64 is entirely renderable characters (unlike ASCII or UNICODE))
    const hash = SHA256(text).toString(Hex);
    return $("#interactive-sha2-hash").html(hash);
});
