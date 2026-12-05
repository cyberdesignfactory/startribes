goog.provide('viewer.game_loop');
/**
 * Starts a requestAnimationFrame loop calling `(tick! dt)` every frame,
 * where `dt` is elapsed time in seconds (clamped to 0.1s max so switching
 * tabs doesn't cause huge position jumps).
 * Returns a 0-arg stop function.
 */
viewer.game_loop.start_raf_loop_BANG_ = (function viewer$game_loop$start_raf_loop_BANG_(tick_BANG_){
var running_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
var raf_id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var last_ts = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var step = (function viewer$game_loop$start_raf_loop_BANG__$_step(ts){
if(cljs.core.truth_(cljs.core.deref(running_QMARK_))){
var temp__5823__auto___47626 = cljs.core.deref(last_ts);
if(cljs.core.truth_(temp__5823__auto___47626)){
var prev_47627 = temp__5823__auto___47626;
var dt_47628 = (function (){var x__5090__auto__ = 0.1;
var y__5091__auto__ = ((ts - prev_47627) / 1000.0);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
(tick_BANG_.cljs$core$IFn$_invoke$arity$1 ? tick_BANG_.cljs$core$IFn$_invoke$arity$1(dt_47628) : tick_BANG_.call(null, dt_47628));
} else {
}

cljs.core.reset_BANG_(last_ts,ts);

return cljs.core.reset_BANG_(raf_id,requestAnimationFrame(viewer$game_loop$start_raf_loop_BANG__$_step));
} else {
return null;
}
});
cljs.core.reset_BANG_(raf_id,requestAnimationFrame(step));

return (function (){
cljs.core.reset_BANG_(running_QMARK_,false);

var temp__5823__auto__ = cljs.core.deref(raf_id);
if(cljs.core.truth_(temp__5823__auto__)){
var id = temp__5823__auto__;
cancelAnimationFrame(id);

return cljs.core.reset_BANG_(raf_id,null);
} else {
return null;
}
});
});

//# sourceMappingURL=viewer.game_loop.js.map
