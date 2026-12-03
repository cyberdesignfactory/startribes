goog.provide('viewer.views');
viewer.views.main_panel = (function viewer$views$main_panel(){
var _BANG_ui = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.subs","ui","viewer.subs/ui",-1545783354)], null));
return (function (){
var G__44857 = new cljs.core.Keyword(null,"panel-id","panel-id",2118466015).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(_BANG_ui));
var G__44857__$1 = (((G__44857 instanceof cljs.core.Keyword))?G__44857.fqn:null);
switch (G__44857__$1) {
case "intro":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.panels.intro.intro_panel], null);

break;
case "calibration":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.panels.calibration.calibration_panel], null);

break;
case "home":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.panels.home.home_panel], null);

break;
case "mission":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.panels.mission.mission_panel], null);

break;
case "accomplished":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.panels.accomplished.accomplished_panel], null);

break;
case "failed":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.panels.failed.failed_panel], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__44857__$1)].join('')));

}
});
});

//# sourceMappingURL=viewer.views.js.map
