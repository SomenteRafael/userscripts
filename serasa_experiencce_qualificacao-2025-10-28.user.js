// ==UserScript==
// @name         serasa_experiencce_qualificacao
// @namespace    http://tampermonkey.net/
// @version      2025-10-28
// @description  try to take over the world!
// @author       You
// @match        https://empresas.serasaexperian.com.br/consulta-gratis/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=serasaexperian.com.br
// @grant        none
// @run-at document-end
// ==/UserScript==

(function() {
    'use strict';

    function stuff() {
        let nome = document.getElementsByTagName("h4")[0].childNodes[0].nodeValue.trim()
        let cnpj = document.getElementsByTagName("h4")[0].childNodes[2].nodeValue.trim()
        let endereco = ""
        endereco += document.getElementsByTagName("h6")[2].parentElement.children[1].children[0].children[1].innerHTML.trim() + ", "
        endereco += document.getElementsByTagName("h6")[2].parentElement.children[1].children[1].children[1].innerHTML.trim() + ", "
        endereco += "CEP " + document.getElementsByTagName("h6")[2].parentElement.children[1].children[2].children[1].innerHTML.trim() + ", "
        endereco += document.getElementsByTagName("h6")[2].parentElement.children[1].children[3].children[1].innerHTML.trim() + "/"
        endereco += document.getElementsByTagName("h6")[2].parentElement.children[1].children[4].children[1].innerHTML.trim()
        let txt = nome.toUpperCase() + ", pessoa jurídica de direito privado, com sede em " + endereco + ", inscrita sob o CNPJ nº " + cnpj + ", representada por seus procuradores que subscrevem, "
        let area = document.createElement('textarea')
        document.body.appendChild(area)
        area.value = txt
        area.style.position = "fixed"
        area.style.bottom = "0"
        area.style.top = "30%"
        area.style.width = "1000px"
        area.style.width = "100%"
        area.style.height = "100px"
        area.style.background = "yellow"
    }
    setTimeout(stuff, 3000)
})();