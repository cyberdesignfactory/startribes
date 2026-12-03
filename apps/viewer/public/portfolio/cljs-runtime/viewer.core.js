goog.provide('viewer.core');
var module$node_modules$react$index=shadow.js.require("module$node_modules$react$index", {});
viewer.core.dev_setup = (function viewer$core$dev_setup(){
if(viewer.config.debug_QMARK_){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["dev mode"], 0));
} else {
return null;
}
});
viewer.core.dispatch_keyboard_rules = (function viewer$core$dispatch_keyboard_rules(){
var w = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(87)], null);
var s = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(83)], null);
var left = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(37)], null);
var right = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(39)], null);
var up = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(38)], null);
var down = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(40)], null);
var a = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(65)], null);
var d = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(68)], null);
var esc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keyCode","keyCode",1964303637),(27)], null);
re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("re-pressed.core","set-keydown-rules","re-pressed.core/set-keydown-rules",1002257871),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"event-keys","event-keys",-835966631),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-thrust","viewer.events/set-ship-thrust",1698788466),1.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [w], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-thrust","viewer.events/set-ship-thrust",1698788466),-1.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [s], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-rudder","viewer.events/set-ship-rudder",-54185901),-1.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [left], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-rudder","viewer.events/set-ship-rudder",-54185901),1.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [right], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"primary","primary",817773892),true], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [up], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"secondary","secondary",-669381460),true], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [down], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-strafe","viewer.events/set-ship-strafe",-1029504415),-1.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [a], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-strafe","viewer.events/set-ship-strafe",-1029504415),1.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [d], null)], null)], null)], null)], null));

return re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("re-pressed.core","set-keyup-rules","re-pressed.core/set-keyup-rules",519284589),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"event-keys","event-keys",-835966631),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-thrust","viewer.events/set-ship-thrust",1698788466),0.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [w], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-thrust","viewer.events/set-ship-thrust",1698788466),0.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [s], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-rudder","viewer.events/set-ship-rudder",-54185901),0.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [left], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-rudder","viewer.events/set-ship-rudder",-54185901),0.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [right], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"primary","primary",817773892),false], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [up], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"secondary","secondary",-669381460),false], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [down], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-strafe","viewer.events/set-ship-strafe",-1029504415),0.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [a], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-ship-strafe","viewer.events/set-ship-strafe",-1029504415),0.0], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [d], null)], null)], null)], null)], null));
});
viewer.core.mount_root = (function viewer$core$mount_root(){
re_frame.core.clear_subscription_cache_BANG_();

var root_el = document.getElementById("app");
reagent.dom.unmount_component_at_node(root_el);

return reagent.dom.render.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.views.main_panel], null),root_el);
});
viewer.core.init = (function viewer$core$init(){
re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","initialize-db","viewer.events/initialize-db",1746277323)], null));

re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","initialize-touch-listener","viewer.events/initialize-touch-listener",-1491246652)], null));

re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("re-pressed.core","add-keyboard-event-listener","re-pressed.core/add-keyboard-event-listener",719500381),"keydown"], null));

re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("re-pressed.core","add-keyboard-event-listener","re-pressed.core/add-keyboard-event-listener",719500381),"keyup"], null));

re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("breaking-point.core","set-breakpoints","breaking-point.core/set-breakpoints",607629013),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"breakpoints","breakpoints",1018731739),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mobile","mobile",1403078170),(768),new cljs.core.Keyword(null,"tablet","tablet",-318585919),(992),new cljs.core.Keyword(null,"small-monitor","small-monitor",-1851699481),(1200),new cljs.core.Keyword(null,"large-monitor","large-monitor",-1142074365)], null),new cljs.core.Keyword(null,"debounce-ms","debounce-ms",-1127263167),(166)], null)], null));

viewer.core.dispatch_keyboard_rules();

viewer.core.dev_setup();

viewer.core.mount_root();

return setInterval((function (){
var t = (new Date()).getTime();
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","game-cycle","viewer.events/game-cycle",1280325604),t], null));
}),(10));
});
viewer.core.key_inspector_inner = (function viewer$core$key_inspector_inner(){
var vec__33885 = module$node_modules$react$index.useState(cljs.core.PersistentHashSet.EMPTY);
var held_keys = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33885,(0),null);
var set_held_keys_BANG_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33885,(1),null);
module$node_modules$react$index.useEffect((function (){
var G__33888 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-down","on-down",2037743467),(function (e){
if(cljs.core.truth_(e.repeat)){
return null;
} else {
var G__33889 = (function (p1__33883_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__33883_SHARP_,e.key);
});
return (set_held_keys_BANG_.cljs$core$IFn$_invoke$arity$1 ? set_held_keys_BANG_.cljs$core$IFn$_invoke$arity$1(G__33889) : set_held_keys_BANG_.call(null, G__33889));
}
}),new cljs.core.Keyword(null,"on-up","on-up",-127496699),(function (e){
var G__33890 = (function (p1__33884_SHARP_){
return cljs.core.disj.cljs$core$IFn$_invoke$arity$2(p1__33884_SHARP_,e.key);
});
return (set_held_keys_BANG_.cljs$core$IFn$_invoke$arity$1 ? set_held_keys_BANG_.cljs$core$IFn$_invoke$arity$1(G__33890) : set_held_keys_BANG_.call(null, G__33890));
})], null);
return (viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$1 ? viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$1(G__33888) : viewer.keyboard.listen_keys_BANG_.call(null, G__33888));
}),[]);

return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),"Active Keys:"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([held_keys], 0))], null)], null);
});
viewer.core.key_inspector = (function viewer$core$key_inspector(){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"f>","f>",1484564198),viewer.core.key_inspector_inner], null);
});
viewer.core.shortcut_listener_inner = (function viewer$core$shortcut_listener_inner(){
var vec__33893 = module$node_modules$react$index.useState(null);
var last_event = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33893,(0),null);
var set_last_event_BANG_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33893,(1),null);
module$node_modules$react$index.useEffect((function (){
var G__33896 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-down","on-down",2037743467),(function (e){
var G__33897 = ["Down: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e.key)].join('');
return (set_last_event_BANG_.cljs$core$IFn$_invoke$arity$1 ? set_last_event_BANG_.cljs$core$IFn$_invoke$arity$1(G__33897) : set_last_event_BANG_.call(null, G__33897));
}),new cljs.core.Keyword(null,"on-up","on-up",-127496699),(function (e){
var G__33898 = ["Up: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e.key)].join('');
return (set_last_event_BANG_.cljs$core$IFn$_invoke$arity$1 ? set_last_event_BANG_.cljs$core$IFn$_invoke$arity$1(G__33898) : set_last_event_BANG_.call(null, G__33898));
})], null);
return (viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$1 ? viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$1(G__33896) : viewer.keyboard.listen_keys_BANG_.call(null, G__33896));
}),[]);

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),(function (){var or__5002__auto__ = last_event;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Press any key...";
}
})()], null);
});
viewer.core.shortcut_listener = (function viewer$core$shortcut_listener(){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"f>","f>",1484564198),viewer.core.shortcut_listener_inner], null);
});

//# sourceMappingURL=viewer.core.js.map
