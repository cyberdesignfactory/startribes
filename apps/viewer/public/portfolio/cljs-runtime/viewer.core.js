goog.provide('viewer.core');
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
viewer.core.key_inspector = (function viewer$core$key_inspector(){
var with_let44911 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let44911","with-let44911",34148344));
var temp__5827__auto___44922 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5827__auto___44922 == null)){
} else {
var c__32133__auto___44923 = temp__5827__auto___44922;
if((with_let44911.generation === c__32133__auto___44923.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error(["Warning: The same with-let is being used more ","than once in the same reactive context."].join(''));
} else {
}
} else {
}

(with_let44911.generation = c__32133__auto___44923.ratomGeneration);
}

var init44912 = (with_let44911.length === (0));
var held_keys = ((((init44912) || (cljs.core.not(with_let44911.hasOwnProperty((0))))))?(with_let44911[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashSet.EMPTY)):(with_let44911[(0)]));
var unlisten = ((((init44912) || (cljs.core.not(with_let44911.hasOwnProperty((1))))))?(with_let44911[(1)] = viewer.keyboard.track_held_keys_BANG_.cljs$core$IFn$_invoke$arity$1(held_keys)):(with_let44911[(1)]));
var res44913 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),"Active Keys:"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.deref(held_keys)], 0))], null)], null);
var destroy__32132__auto___44924 = (function (){
return (unlisten.cljs$core$IFn$_invoke$arity$0 ? unlisten.cljs$core$IFn$_invoke$arity$0() : unlisten.call(null, ));
});
if(reagent.ratom.reactive_QMARK_()){
if((with_let44911.destroy == null)){
(with_let44911.destroy = destroy__32132__auto___44924);
} else {
}
} else {
destroy__32132__auto___44924();
}

return res44913;
});
viewer.core.key_inspector = (function viewer$core$key_inspector(){
var with_let44914 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let44914","with-let44914",-1075571973));
var temp__5827__auto___44926 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5827__auto___44926 == null)){
} else {
var c__32133__auto___44929 = temp__5827__auto___44926;
if((with_let44914.generation === c__32133__auto___44929.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error(["Warning: The same with-let is being used more ","than once in the same reactive context."].join(''));
} else {
}
} else {
}

(with_let44914.generation = c__32133__auto___44929.ratomGeneration);
}

var init44915 = (with_let44914.length === (0));
var held_keys = ((((init44915) || (cljs.core.not(with_let44914.hasOwnProperty((0))))))?(with_let44914[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashSet.EMPTY)):(with_let44914[(0)]));
var unlisten = ((((init44915) || (cljs.core.not(with_let44914.hasOwnProperty((1))))))?(with_let44914[(1)] = viewer.keyboard.track_held_keys_BANG_.cljs$core$IFn$_invoke$arity$1(held_keys)):(with_let44914[(1)]));
var res44916 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),"Active Keys:"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.deref(held_keys)], 0))], null)], null);
var destroy__32132__auto___44933 = (function (){
return (unlisten.cljs$core$IFn$_invoke$arity$0 ? unlisten.cljs$core$IFn$_invoke$arity$0() : unlisten.call(null, ));
});
if(reagent.ratom.reactive_QMARK_()){
if((with_let44914.destroy == null)){
(with_let44914.destroy = destroy__32132__auto___44933);
} else {
}
} else {
destroy__32132__auto___44933();
}

return res44916;
});
viewer.core.shortcut_listener = (function viewer$core$shortcut_listener(){
var with_let44919 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let44919","with-let44919",20213542));
var temp__5827__auto___44934 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5827__auto___44934 == null)){
} else {
var c__32133__auto___44935 = temp__5827__auto___44934;
if((with_let44919.generation === c__32133__auto___44935.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error(["Warning: The same with-let is being used more ","than once in the same reactive context."].join(''));
} else {
}
} else {
}

(with_let44919.generation = c__32133__auto___44935.ratomGeneration);
}

var init44920 = (with_let44919.length === (0));
var last_event = ((((init44920) || (cljs.core.not(with_let44919.hasOwnProperty((0))))))?(with_let44919[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let44919[(0)]));
var unlisten = ((((init44920) || (cljs.core.not(with_let44919.hasOwnProperty((1))))))?(with_let44919[(1)] = viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-down","on-down",2037743467),(function (p1__44917_SHARP_){
return cljs.core.reset_BANG_(last_event,["Down: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__44917_SHARP_.key)].join(''));
}),new cljs.core.Keyword(null,"on-up","on-up",-127496699),(function (p1__44918_SHARP_){
return cljs.core.reset_BANG_(last_event,["Up: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__44918_SHARP_.key)].join(''));
})], null))):(with_let44919[(1)]));
var res44921 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),(function (){var or__5002__auto__ = cljs.core.deref(last_event);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Press any key...";
}
})()], null);
var destroy__32132__auto___44936 = (function (){
return (unlisten.cljs$core$IFn$_invoke$arity$0 ? unlisten.cljs$core$IFn$_invoke$arity$0() : unlisten.call(null, ));
});
if(reagent.ratom.reactive_QMARK_()){
if((with_let44919.destroy == null)){
(with_let44919.destroy = destroy__32132__auto___44936);
} else {
}
} else {
destroy__32132__auto___44936();
}

return res44921;
});

//# sourceMappingURL=viewer.core.js.map
