goog.provide('re_frame.trace');
re_frame.trace.id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
re_frame.trace._STAR_current_trace_STAR_ = null;
re_frame.trace.reset_tracing_BANG_ = (function re_frame$trace$reset_tracing_BANG_(){
return cljs.core.reset_BANG_(re_frame.trace.id,(0));
});
/**
 * @define {boolean}
 */
re_frame.trace.trace_enabled_QMARK_ = goog.define("re_frame.trace.trace_enabled_QMARK_",false);
/**
 * See https://groups.google.com/d/msg/clojurescript/jk43kmYiMhA/IHglVr_TPdgJ for more details
 */
re_frame.trace.is_trace_enabled_QMARK_ = (function re_frame$trace$is_trace_enabled_QMARK_(){
return re_frame.trace.trace_enabled_QMARK_;
});
re_frame.trace.trace_cbs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
if((typeof re_frame !== 'undefined') && (typeof re_frame.trace !== 'undefined') && (typeof re_frame.trace.traces !== 'undefined')){
} else {
re_frame.trace.traces = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
}
if((typeof re_frame !== 'undefined') && (typeof re_frame.trace !== 'undefined') && (typeof re_frame.trace.next_delivery !== 'undefined')){
} else {
re_frame.trace.next_delivery = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
}
/**
 * Registers a tracing callback function which will receive a collection of one or more traces.
 *   Will replace an existing callback function if it shares the same key.
 */
re_frame.trace.register_trace_cb = (function re_frame$trace$register_trace_cb(key,f){
if(re_frame.trace.trace_enabled_QMARK_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(re_frame.trace.trace_cbs,cljs.core.assoc,key,f);
} else {
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Tracing is not enabled. Please set {\"re_frame.trace.trace_enabled_QMARK_\" true} in :closure-defines. See: https://github.com/day8/re-frame-10x#installation."], 0));
}
});
re_frame.trace.remove_trace_cb = (function re_frame$trace$remove_trace_cb(key){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.trace_cbs,cljs.core.dissoc,key);

return null;
});
re_frame.trace.next_id = (function re_frame$trace$next_id(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(re_frame.trace.id,cljs.core.inc);
});
re_frame.trace.start_trace = (function re_frame$trace$start_trace(p__33395){
var map__33396 = p__33395;
var map__33396__$1 = cljs.core.__destructure_map(map__33396);
var operation = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33396__$1,new cljs.core.Keyword(null,"operation","operation",-1267664310));
var op_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33396__$1,new cljs.core.Keyword(null,"op-type","op-type",-1636141668));
var tags = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33396__$1,new cljs.core.Keyword(null,"tags","tags",1771418977));
var child_of = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33396__$1,new cljs.core.Keyword(null,"child-of","child-of",-903376662));
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),re_frame.trace.next_id(),new cljs.core.Keyword(null,"operation","operation",-1267664310),operation,new cljs.core.Keyword(null,"op-type","op-type",-1636141668),op_type,new cljs.core.Keyword(null,"tags","tags",1771418977),tags,new cljs.core.Keyword(null,"child-of","child-of",-903376662),(function (){var or__5002__auto__ = child_of;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_);
}
})(),new cljs.core.Keyword(null,"start","start",-355208981),re_frame.interop.now()], null);
});
re_frame.trace.debounce_time = (50);
re_frame.trace.debounce = (function re_frame$trace$debounce(f,interval){
return goog.functions.debounce(f,interval);
});
re_frame.trace.schedule_debounce = re_frame.trace.debounce((function re_frame$trace$tracing_cb_debounced(){
var seq__33399_33427 = cljs.core.seq(cljs.core.deref(re_frame.trace.trace_cbs));
var chunk__33400_33428 = null;
var count__33401_33429 = (0);
var i__33402_33430 = (0);
while(true){
if((i__33402_33430 < count__33401_33429)){
var vec__33414_33431 = chunk__33400_33428.cljs$core$IIndexed$_nth$arity$2(null, i__33402_33430);
var k_33432 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33414_33431,(0),null);
var cb_33433 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33414_33431,(1),null);
try{var G__33418_33434 = cljs.core.deref(re_frame.trace.traces);
(cb_33433.cljs$core$IFn$_invoke$arity$1 ? cb_33433.cljs$core$IFn$_invoke$arity$1(G__33418_33434) : cb_33433.call(null, G__33418_33434));
}catch (e33417){var e_33435 = e33417;
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Error thrown from trace cb",k_33432,"while storing",cljs.core.deref(re_frame.trace.traces),e_33435], 0));
}

var G__33440 = seq__33399_33427;
var G__33441 = chunk__33400_33428;
var G__33442 = count__33401_33429;
var G__33443 = (i__33402_33430 + (1));
seq__33399_33427 = G__33440;
chunk__33400_33428 = G__33441;
count__33401_33429 = G__33442;
i__33402_33430 = G__33443;
continue;
} else {
var temp__5823__auto___33445 = cljs.core.seq(seq__33399_33427);
if(temp__5823__auto___33445){
var seq__33399_33446__$1 = temp__5823__auto___33445;
if(cljs.core.chunked_seq_QMARK_(seq__33399_33446__$1)){
var c__5525__auto___33450 = cljs.core.chunk_first(seq__33399_33446__$1);
var G__33451 = cljs.core.chunk_rest(seq__33399_33446__$1);
var G__33452 = c__5525__auto___33450;
var G__33453 = cljs.core.count(c__5525__auto___33450);
var G__33454 = (0);
seq__33399_33427 = G__33451;
chunk__33400_33428 = G__33452;
count__33401_33429 = G__33453;
i__33402_33430 = G__33454;
continue;
} else {
var vec__33419_33456 = cljs.core.first(seq__33399_33446__$1);
var k_33457 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33419_33456,(0),null);
var cb_33458 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33419_33456,(1),null);
try{var G__33423_33460 = cljs.core.deref(re_frame.trace.traces);
(cb_33458.cljs$core$IFn$_invoke$arity$1 ? cb_33458.cljs$core$IFn$_invoke$arity$1(G__33423_33460) : cb_33458.call(null, G__33423_33460));
}catch (e33422){var e_33461 = e33422;
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Error thrown from trace cb",k_33457,"while storing",cljs.core.deref(re_frame.trace.traces),e_33461], 0));
}

var G__33462 = cljs.core.next(seq__33399_33446__$1);
var G__33463 = null;
var G__33464 = (0);
var G__33465 = (0);
seq__33399_33427 = G__33462;
chunk__33400_33428 = G__33463;
count__33401_33429 = G__33464;
i__33402_33430 = G__33465;
continue;
}
} else {
}
}
break;
}

return cljs.core.reset_BANG_(re_frame.trace.traces,cljs.core.PersistentVector.EMPTY);
}),re_frame.trace.debounce_time);
re_frame.trace.run_tracing_callbacks_BANG_ = (function re_frame$trace$run_tracing_callbacks_BANG_(now){
if(((cljs.core.deref(re_frame.trace.next_delivery) - (25)) < now)){
(re_frame.trace.schedule_debounce.cljs$core$IFn$_invoke$arity$0 ? re_frame.trace.schedule_debounce.cljs$core$IFn$_invoke$arity$0() : re_frame.trace.schedule_debounce.call(null, ));

return cljs.core.reset_BANG_(re_frame.trace.next_delivery,(now + re_frame.trace.debounce_time));
} else {
return null;
}
});

//# sourceMappingURL=re_frame.trace.js.map
