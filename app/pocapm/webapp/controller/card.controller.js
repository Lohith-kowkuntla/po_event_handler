sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], (Controller,UIComponent) => {
    "use strict";

    return Controller.extend("pocapm.controller.card", {
        onInit() {
        },
        OnVendor:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("Vendor")
        },
        OnMaterial:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("material")
        },
        OnGoodsHeader:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("GoodsHeader")
        },
        OnGoodsItems:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("GoodsItems")
        },
        OnInvHeader:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("InvHeader")
        },
        OnInvItems:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("InvItems")
        },
        OnPOHeader:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("POHeader")
        },
        OnPOItems:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("POItems")
        },
        OnAudit:function(){
            var a = UIComponent.getRouterFor(this);
            a.navTo("Audit")
        }
    });
    });