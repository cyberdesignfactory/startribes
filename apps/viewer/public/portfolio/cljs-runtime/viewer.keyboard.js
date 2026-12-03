goog.provide('viewer.keyboard');
var module$node_modules$react$index=shadow.js.require("module$node_modules$react$index", {});
/**
 * Creates a Reagent atom initialized to #{} and attaches listeners to `target`
 * (defaults to js/document) to keep it updated with currently held keys.
 * Clears the set on window blur so keys don't stick when switching tabs.
 * Returns {:held-keys <ratom>, :dispose! <cleanup-fn>}.
 */
viewer.keyboard.create_held_keys = (function viewer$keyboard$create_held_keys(var_args){
var G__33218 = arguments.length;
switch (G__33218) {
case 0:
return viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$0 = (function (){
return viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$1(document);
}));

(viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$1 = (function (target){
var held_keys = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashSet.EMPTY);
var on_down = (function (e){
if(cljs.core.truth_(e.repeat)){
return null;
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(held_keys,cljs.core.conj,e.key);
}
});
var on_up = (function (e){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(held_keys,cljs.core.disj,e.key);
});
var on_blur = (function (_){
return cljs.core.reset_BANG_(held_keys,cljs.core.PersistentHashSet.EMPTY);
});
var down_key = goog.events.listen(target,goog.events.EventType.KEYDOWN,on_down);
var up_key = goog.events.listen(target,goog.events.EventType.KEYUP,on_up);
var blur_key = goog.events.listen(window,goog.events.EventType.BLUR,on_blur);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"held-keys","held-keys",123907055),held_keys,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024),(function (){
goog.events.unlistenByKey(down_key);

goog.events.unlistenByKey(up_key);

goog.events.unlistenByKey(blur_key);

return cljs.core.reset_BANG_(held_keys,cljs.core.PersistentHashSet.EMPTY);
})], null);
}));

(viewer.keyboard.create_held_keys.cljs$lang$maxFixedArity = 1);

/**
 * React hook that manages a held-keys ratom for the lifetime of a component.
 * Must be called inside a Reagent :f> functional component.
 * Returns the `held-keys` ratom.
 */
viewer.keyboard.use_held_keys = (function viewer$keyboard$use_held_keys(var_args){
var G__33223 = arguments.length;
switch (G__33223) {
case 0:
return viewer.keyboard.use_held_keys.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return viewer.keyboard.use_held_keys.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(viewer.keyboard.use_held_keys.cljs$core$IFn$_invoke$arity$0 = (function (){
return viewer.keyboard.use_held_keys.cljs$core$IFn$_invoke$arity$1(document);
}));

(viewer.keyboard.use_held_keys.cljs$core$IFn$_invoke$arity$1 = (function (target){
var vec__33224 = module$node_modules$react$index.useState((function (){
return viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$1(target);
}));
var map__33227 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33224,(0),null);
var map__33227__$1 = cljs.core.__destructure_map(map__33227);
var held_keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33227__$1,new cljs.core.Keyword(null,"held-keys","held-keys",123907055));
var dispose_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33227__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
module$node_modules$react$index.useEffect((function (){
return dispose_BANG_;
}),[dispose_BANG_]);

return held_keys;
}));

(viewer.keyboard.use_held_keys.cljs$lang$maxFixedArity = 1);

viewer.keyboard.with_held_keys_inner = (function viewer$keyboard$with_held_keys_inner(target,render_fn){
var held_keys = viewer.keyboard.use_held_keys.cljs$core$IFn$_invoke$arity$1(target);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [render_fn,held_keys], null);
});
/**
 * Reagent wrapper component that mounts a held-keys listener and renders
 * [render-fn held-keys]. Automatically cleans up on unmount.
 */
viewer.keyboard.with_held_keys = (function viewer$keyboard$with_held_keys(var_args){
var G__33229 = arguments.length;
switch (G__33229) {
case 1:
return viewer.keyboard.with_held_keys.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return viewer.keyboard.with_held_keys.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(viewer.keyboard.with_held_keys.cljs$core$IFn$_invoke$arity$1 = (function (render_fn){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.keyboard.with_held_keys,document,render_fn], null);
}));

(viewer.keyboard.with_held_keys.cljs$core$IFn$_invoke$arity$2 = (function (target,render_fn){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"f>","f>",1484564198),viewer.keyboard.with_held_keys_inner,target,render_fn], null);
}));

(viewer.keyboard.with_held_keys.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=viewer.keyboard.js.map
