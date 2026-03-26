(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["pages-refresher-refresher-module"],{

/***/ "./src/app/pages/refresher/refresher.module.ts":
/*!*****************************************************!*\
  !*** ./src/app/pages/refresher/refresher.module.ts ***!
  \*****************************************************/
/*! exports provided: RefresherPageModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RefresherPageModule", function() { return RefresherPageModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ "./node_modules/@ionic/angular/dist/fesm5.js");
/* harmony import */ var _refresher_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./refresher.page */ "./src/app/pages/refresher/refresher.page.ts");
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
        component: _refresher_page__WEBPACK_IMPORTED_MODULE_5__["RefresherPage"]
    }
];
var RefresherPageModule = /** @class */ (function () {
    function RefresherPageModule() {
    }
    RefresherPageModule = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormsModule"],
                _ionic_angular__WEBPACK_IMPORTED_MODULE_4__["IonicModule"],
                _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"].forChild(routes),
                _components_components_module__WEBPACK_IMPORTED_MODULE_6__["ComponentsModule"]
            ],
            declarations: [_refresher_page__WEBPACK_IMPORTED_MODULE_5__["RefresherPage"]]
        })
    ], RefresherPageModule);
    return RefresherPageModule;
}());



/***/ }),

/***/ "./src/app/pages/refresher/refresher.page.html":
/*!*****************************************************!*\
  !*** ./src/app/pages/refresher/refresher.page.html ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<app-header titulo=\"Refresher\"></app-header>\n\n<ion-content padding>\n\n  <ion-refresher slot=\"fixed\" (ionRefresh)=\"doRefresh($event)\">\n    <ion-refresher-content></ion-refresher-content>\n  </ion-refresher>\n\n  <h1 *ngIf=\"items.length === 0\"\n      class=\"animated fadeIn fast\">\n      Pull to refresh\n  </h1>\n\n  <ion-list *ngIf=\"items.length > 0\"\n            class=\"animated fadeIn fast\">\n    <ion-item *ngFor=\"let item of items; let i = index\">\n      Item {{ i + 1 }}\n    </ion-item>\n  </ion-list>\n\n\n</ion-content>\n"

/***/ }),

/***/ "./src/app/pages/refresher/refresher.page.scss":
/*!*****************************************************!*\
  !*** ./src/app/pages/refresher/refresher.page.scss ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3JlZnJlc2hlci9yZWZyZXNoZXIucGFnZS5zY3NzIn0= */"

/***/ }),

/***/ "./src/app/pages/refresher/refresher.page.ts":
/*!***************************************************!*\
  !*** ./src/app/pages/refresher/refresher.page.ts ***!
  \***************************************************/
/*! exports provided: RefresherPage */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RefresherPage", function() { return RefresherPage; });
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

var RefresherPage = /** @class */ (function () {
    function RefresherPage() {
        this.items = [];
    }
    RefresherPage.prototype.ngOnInit = function () {
    };
    RefresherPage.prototype.doRefresh = function (event) {
        var _this = this;
        setTimeout(function () {
            _this.items = Array(40);
            event.target.complete();
        }, 1500);
    };
    RefresherPage = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"])({
            selector: 'app-refresher',
            template: __webpack_require__(/*! ./refresher.page.html */ "./src/app/pages/refresher/refresher.page.html"),
            styles: [__webpack_require__(/*! ./refresher.page.scss */ "./src/app/pages/refresher/refresher.page.scss")]
        }),
        __metadata("design:paramtypes", [])
    ], RefresherPage);
    return RefresherPage;
}());



/***/ })

}]);
//# sourceMappingURL=pages-refresher-refresher-module.js.map