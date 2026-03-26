(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["pages-progress-bar-progress-bar-module"],{

/***/ "./src/app/pages/progress-bar/progress-bar.module.ts":
/*!***********************************************************!*\
  !*** ./src/app/pages/progress-bar/progress-bar.module.ts ***!
  \***********************************************************/
/*! exports provided: ProgressBarPageModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ProgressBarPageModule", function() { return ProgressBarPageModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ "./node_modules/@ionic/angular/dist/fesm5.js");
/* harmony import */ var _progress_bar_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./progress-bar.page */ "./src/app/pages/progress-bar/progress-bar.page.ts");
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../components/components.module */ "./src/app/components/components.module.ts");
var __decorate = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







var routes = [
    {
        path: '',
        component: _progress_bar_page__WEBPACK_IMPORTED_MODULE_5__["ProgressBarPage"]
    }
];
var ProgressBarPageModule = /** @class */ (function () {
    function ProgressBarPageModule() {
    }
    ProgressBarPageModule = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormsModule"],
                _ionic_angular__WEBPACK_IMPORTED_MODULE_4__["IonicModule"],
                _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"].forChild(routes),
                _components_components_module__WEBPACK_IMPORTED_MODULE_6__["ComponentsModule"]
            ],
            declarations: [_progress_bar_page__WEBPACK_IMPORTED_MODULE_5__["ProgressBarPage"]]
        })
    ], ProgressBarPageModule);
    return ProgressBarPageModule;
}());



/***/ }),

/***/ "./src/app/pages/progress-bar/progress-bar.page.html":
/*!***********************************************************!*\
  !*** ./src/app/pages/progress-bar/progress-bar.page.html ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<app-header titulo=\"ProgressBar Range\"></app-header>\n\n<ion-content padding>\n\n  <ion-progress-bar [value]=\"porcentaje\"></ion-progress-bar>\n\n\n  <ion-list>\n\n    <ion-item>\n      <ion-range (ionChange)=\"cambioRango( $event )\"\n                 min=\"1\"\n                 max=\"100\"\n                 pin=\"true\"\n                 color=\"tertiary\">\n        <ion-label slot=\"start\">0</ion-label>\n        <ion-label slot=\"end\">100</ion-label>\n      </ion-range>\n    </ion-item>\n\n  </ion-list>\n\n\n</ion-content>\n"

/***/ }),

/***/ "./src/app/pages/progress-bar/progress-bar.page.scss":
/*!***********************************************************!*\
  !*** ./src/app/pages/progress-bar/progress-bar.page.scss ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3Byb2dyZXNzLWJhci9wcm9ncmVzcy1iYXIucGFnZS5zY3NzIn0= */"

/***/ }),

/***/ "./src/app/pages/progress-bar/progress-bar.page.ts":
/*!*********************************************************!*\
  !*** ./src/app/pages/progress-bar/progress-bar.page.ts ***!
  \*********************************************************/
/*! exports provided: ProgressBarPage */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ProgressBarPage", function() { return ProgressBarPage; });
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

var ProgressBarPage = /** @class */ (function () {
    function ProgressBarPage() {
        this.porcentaje = 0.05;
    }
    ProgressBarPage.prototype.ngOnInit = function () {
    };
    ProgressBarPage.prototype.cambioRango = function (event) {
        console.log(event);
        this.porcentaje = event.detail.value / 100;
    };
    ProgressBarPage = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"])({
            selector: 'app-progress-bar',
            template: __webpack_require__(/*! ./progress-bar.page.html */ "./src/app/pages/progress-bar/progress-bar.page.html"),
            styles: [__webpack_require__(/*! ./progress-bar.page.scss */ "./src/app/pages/progress-bar/progress-bar.page.scss")]
        }),
        __metadata("design:paramtypes", [])
    ], ProgressBarPage);
    return ProgressBarPage;
}());



/***/ })

}]);
//# sourceMappingURL=pages-progress-bar-progress-bar-module.js.map