goog.provide('viewer.keyboard');
/**
 * Attaches keydown and keyup listeners to `target` (defaults to js/document).
 * `handlers` is a map with optional :on-down and :on-up functions.
 * Returns a zero-arg cleanup function.
 */
viewer.keyboard.listen_keys_BANG_ = (function viewer$keyboard$listen_keys_BANG_(var_args){
var G__33724 = arguments.length;
switch (G__33724) {
case 1:
return viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (handlers){
return viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$2(document,handlers);
}));

(viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (target,p__33727){
var map__33728 = p__33727;
var map__33728__$1 = cljs.core.__destructure_map(map__33728);
var on_down = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33728__$1,new cljs.core.Keyword(null,"on-down","on-down",2037743467));
var on_up = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33728__$1,new cljs.core.Keyword(null,"on-up","on-up",-127496699));
var down_key = (cljs.core.truth_(on_down)?goog.events.listen(target,goog.events.EventType.KEYDOWN,on_down):null);
var up_key = (cljs.core.truth_(on_up)?goog.events.listen(target,goog.events.EventType.KEYUP,on_up):null);
return (function (){
if(cljs.core.truth_(down_key)){
goog.events.unlistenByKey(down_key);
} else {
}

if(cljs.core.truth_(up_key)){
return goog.events.unlistenByKey(up_key);
} else {
return null;
}
});
}));

(viewer.keyboard.listen_keys_BANG_.cljs$lang$maxFixedArity = 2);

/**
 * Populates `state-atom` (a set) with currently pressed keys.
 * Ignores auto-repeat keydown events. Returns a cleanup function.
 */
viewer.keyboard.track_held_keys_BANG_ = (function viewer$keyboard$track_held_keys_BANG_(var_args){
var G__33744 = arguments.length;
switch (G__33744) {
case 1:
return viewer.keyboard.track_held_keys_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return viewer.keyboard.track_held_keys_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(viewer.keyboard.track_held_keys_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (state_atom){
return viewer.keyboard.track_held_keys_BANG_.cljs$core$IFn$_invoke$arity$2(document,state_atom);
}));

(viewer.keyboard.track_held_keys_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (target,state_atom){
return viewer.keyboard.listen_keys_BANG_.cljs$core$IFn$_invoke$arity$2(target,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-down","on-down",2037743467),(function (e){
if(cljs.core.truth_(e.repeat)){
return null;
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state_atom,cljs.core.conj,e.key);
}
}),new cljs.core.Keyword(null,"on-up","on-up",-127496699),(function (e){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state_atom,cljs.core.disj,e.key);
})], null));
}));

(viewer.keyboard.track_held_keys_BANG_.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=viewer.keyboard.js.map
