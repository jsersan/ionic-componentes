(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["pages-botones-botones-module"],{

/***/ "./src/app/pages/botones/botones.module.ts":
/*!*************************************************!*\
  !*** ./src/app/pages/botones/botones.module.ts ***!
  \*************************************************/
/*! exports provided: BotonesPageModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BotonesPageModule", function() { return BotonesPageModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ "./node_modules/@ionic/angular/dist/fesm5.js");
/* harmony import */ var _botones_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./botones.page */ "./src/app/pages/botones/botones.page.ts");
var __decorate = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};






var routes = [
    {
        path: '',
        component: _botones_page__WEBPACK_IMPORTED_MODULE_5__["BotonesPage"]
    }
];
var BotonesPageModule = /** @class */ (function () {
    function BotonesPageModule() {
    }
    BotonesPageModule = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormsModule"],
                _ionic_angular__WEBPACK_IMPORTED_MODULE_4__["IonicModule"],
                _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"].forChild(routes)
            ],
            declarations: [_botones_page__WEBPACK_IMPORTED_MODULE_5__["BotonesPage"]]
        })
    ], BotonesPageModule);
    return BotonesPageModule;
}());



/***/ }),

/***/ "./src/app/pages/botones/botones.page.html":
/*!*************************************************!*\
  !*** ./src/app/pages/botones/botones.page.html ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<ion-header no-border>\n    <ion-toolbar>\n\n        <ion-buttons slot=\"start\">\n            <ion-back-button defaultHref=\"/\"></ion-back-button>\n        </ion-buttons>\n\n        <ion-title>Botones</ion-title>\n\n        <ion-buttons slot=\"end\">\n\n            <ion-button color=\"primary\">\n                <ion-icon name=\"star\"></ion-icon>\n            </ion-button>\n\n            <ion-button color=\"primary\">\n                <ion-icon name=\"heart\"></ion-icon>\n            </ion-button>\n        </ion-buttons>\n\n    </ion-toolbar>\n</ion-header>\n\n<ion-content padding>\n    <!-- Botones normales -->\n    <ion-button size=\"small\" expand=\"full\">Small</ion-button>\n    <ion-button size=\"default\" expand=\"full\">Default</ion-button>\n    <ion-button size=\"large\" expand=\"full\">Large</ion-button>\n\n    <!-- Anchor -->\n    <ion-button class=\"top-20\" expand=\"full\" routerLink=\"/alert\" color=\"tertiary\">\n        Anchor\n    </ion-button>\n\n    <!-- ion-row + ion-col -->\n    <ion-row class=\"top-20\">\n        <ion-col>\n            <ion-button expand=\"full\" routerLink=\"/avatar\" color=\"tertiary\">\n                Avatar\n            </ion-button>\n        </ion-col>\n        <ion-col>\n            <ion-button expand=\"full\" routerLink=\"/action-sheet\" color=\"tertiary\">\n                Action-Sheet\n            </ion-button>\n        </ion-col>\n    </ion-row>\n\n    <!-- Fill -->\n    <ion-button class=\"top-20\" fill=\"clear\">Clear</ion-button>\n    <ion-button class=\"top-20\" fill=\"outline\">Outline</ion-button>\n    <ion-button class=\"top-20\" fill=\"solid\">Solid</ion-button>\n\n</ion-content>"

/***/ }),

/***/ "./src/app/pages/botones/botones.page.scss":
/*!*************************************************!*\
  !*** ./src/app/pages/botones/botones.page.scss ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".top-20 {\n  margin-top: 20px; }\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9BcHBsaWNhdGlvbnMvWEFNUFAveGFtcHBmaWxlcy9odGRvY3MvaW9uaWMvMDUtZGVzcGxpZWd1ZS9zcmMvYXBwL3BhZ2VzL2JvdG9uZXMvYm90b25lcy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUE7RUFDSSxnQkFBZ0IsRUFBQSIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL2JvdG9uZXMvYm90b25lcy5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcblxuLnRvcC0yMCB7XG4gICAgbWFyZ2luLXRvcDogMjBweDtcbn0iXX0= */"

/***/ }),

/***/ "./src/app/pages/botones/botones.page.ts":
/*!***********************************************!*\
  !*** ./src/app/pages/botones/botones.page.ts ***!
  \***********************************************/
/*! exports provided: BotonesPage */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BotonesPage", function() { return BotonesPage; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
var __decorate = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (undefined && undefined.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};

var BotonesPage = /** @class */ (function () {
    function BotonesPage() {
    }
    BotonesPage.prototype.ngOnInit = function () {
    };
    BotonesPage = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"])({
            selector: 'app-botones',
            template: __webpack_require__(/*! ./botones.page.html */ "./src/app/pages/botones/botones.page.html"),
            styles: [__webpack_require__(/*! ./botones.page.scss */ "./src/app/pages/botones/botones.page.scss")]
        }),
        __metadata("design:paramtypes", [])
    ], BotonesPage);
    return BotonesPage;
}());



/***/ })

}]);
//# sourceMappingURL=pages-botones-botones-module.js.map