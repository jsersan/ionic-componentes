(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["pages-grid-grid-module"],{

/***/ "./src/app/pages/grid/grid.module.ts":
/*!*******************************************!*\
  !*** ./src/app/pages/grid/grid.module.ts ***!
  \*******************************************/
/*! exports provided: GridPageModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GridPageModule", function() { return GridPageModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ "./node_modules/@ionic/angular/dist/fesm5.js");
/* harmony import */ var _grid_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./grid.page */ "./src/app/pages/grid/grid.page.ts");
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
        component: _grid_page__WEBPACK_IMPORTED_MODULE_5__["GridPage"]
    }
];
var GridPageModule = /** @class */ (function () {
    function GridPageModule() {
    }
    GridPageModule = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormsModule"],
                _ionic_angular__WEBPACK_IMPORTED_MODULE_4__["IonicModule"],
                _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"].forChild(routes),
                _components_components_module__WEBPACK_IMPORTED_MODULE_6__["ComponentsModule"]
            ],
            declarations: [_grid_page__WEBPACK_IMPORTED_MODULE_5__["GridPage"]]
        })
    ], GridPageModule);
    return GridPageModule;
}());



/***/ }),

/***/ "./src/app/pages/grid/grid.page.html":
/*!*******************************************!*\
  !*** ./src/app/pages/grid/grid.page.html ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<app-header titulo=\"Grid Row\"></app-header>\n\n<ion-content padding fullscreen>\n\n    <ion-grid fixed>\n\n        <!-- <ion-row>\n      <ion-col *ngFor=\"let c of [1,1,1,1,1,1,1,1,1,1,1,1]; let i = index\">\n        Hola, item {{ i + 1 }}\n      </ion-col>\n    </ion-row> -->\n\n        <ion-row>\n            <ion-col size=\"12\" size-lg=\"3\" size-md=\"4\" size-sm=\"6\" size-xs=\"12\" *ngFor=\"let c of [1,1,1,1,1,1,1,1,1,1,1,1];\">\n\n                <ion-card>\n                    <ion-img src=\"/assets/shapes.svg\"></ion-img>\n\n                    <ion-card-header>\n                        <ion-card-subtitle>Card Subtitle</ion-card-subtitle>\n                        <ion-card-title>Car Title</ion-card-title>\n                    </ion-card-header>\n                    <ion-card-content>\n                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi iusto obcaecati cupiditate aperiam blanditiis minima voluptatem dolore modi dignissimos, ab odio fugit vitae harum? Quidem, necessitatibus. Repellendus amet quo cupiditate.\n                    </ion-card-content>\n                </ion-card>\n\n            </ion-col>\n        </ion-row>\n    </ion-grid>\n\n</ion-content>"

/***/ }),

/***/ "./src/app/pages/grid/grid.page.scss":
/*!*******************************************!*\
  !*** ./src/app/pages/grid/grid.page.scss ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL2dyaWQvZ3JpZC5wYWdlLnNjc3MifQ== */"

/***/ }),

/***/ "./src/app/pages/grid/grid.page.ts":
/*!*****************************************!*\
  !*** ./src/app/pages/grid/grid.page.ts ***!
  \*****************************************/
/*! exports provided: GridPage */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GridPage", function() { return GridPage; });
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

var GridPage = /** @class */ (function () {
    function GridPage() {
    }
    GridPage.prototype.ngOnInit = function () {
    };
    GridPage = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"])({
            selector: 'app-grid',
            template: __webpack_require__(/*! ./grid.page.html */ "./src/app/pages/grid/grid.page.html"),
            styles: [__webpack_require__(/*! ./grid.page.scss */ "./src/app/pages/grid/grid.page.scss")]
        }),
        __metadata("design:paramtypes", [])
    ], GridPage);
    return GridPage;
}());



/***/ })

}]);
//# sourceMappingURL=pages-grid-grid-module.js.map