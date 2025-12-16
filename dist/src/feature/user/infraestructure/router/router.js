"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dependence_1 = require("../dependence");
const routerUser = (0, express_1.Router)();
routerUser.get("/user/:id", (req, res) => dependence_1.findUserByIdController.run(req, res));
exports.default = routerUser;
