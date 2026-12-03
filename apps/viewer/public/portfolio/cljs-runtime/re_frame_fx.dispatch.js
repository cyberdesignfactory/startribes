goog.provide('re_frame_fx.dispatch');
re_frame_fx.dispatch.deferred_actions = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
re_frame_fx.dispatch.dispatch_debounce = (function re_frame_fx$dispatch$dispatch_debounce(dispatch_map_or_seq){
var cancel_timeout = (function (id){
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(re_frame_fx.dispatch.deferred_actions),id);
if(cljs.core.truth_(temp__5823__auto__)){
var deferred = temp__5823__auto__;
clearTimeout(new cljs.core.Keyword(null,"timer","timer",-1266967739).cljs$core$IFn$_invoke$arity$1(deferred));

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame_fx.dispatch.deferred_actions,cljs.core.dissoc,id);
} else {
return null;
}
});
var run_action = (function (action,event){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),action)){
return re_frame.core.dispatch(event);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),action)){
var seq__34284 = cljs.core.seq(event);
var chunk__34285 = null;
var count__34286 = (0);
var i__34287 = (0);
while(true){
if((i__34287 < count__34286)){
var e = chunk__34285.cljs$core$IIndexed$_nth$arity$2(null, i__34287);
re_frame.core.dispatch(e);


var G__34496 = seq__34284;
var G__34497 = chunk__34285;
var G__34498 = count__34286;
var G__34499 = (i__34287 + (1));
seq__34284 = G__34496;
chunk__34285 = G__34497;
count__34286 = G__34498;
i__34287 = G__34499;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__34284);
if(temp__5823__auto__){
var seq__34284__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__34284__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__34284__$1);
var G__34500 = cljs.core.chunk_rest(seq__34284__$1);
var G__34501 = c__5525__auto__;
var G__34502 = cljs.core.count(c__5525__auto__);
var G__34503 = (0);
seq__34284 = G__34500;
chunk__34285 = G__34501;
count__34286 = G__34502;
i__34287 = G__34503;
continue;
} else {
var e = cljs.core.first(seq__34284__$1);
re_frame.core.dispatch(e);


var G__34504 = cljs.core.next(seq__34284__$1);
var G__34505 = null;
var G__34506 = (0);
var G__34507 = (0);
seq__34284 = G__34504;
chunk__34285 = G__34505;
count__34286 = G__34506;
i__34287 = G__34507;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
}
});
var seq__34317 = cljs.core.seq((function (){var G__34383 = dispatch_map_or_seq;
if((!(cljs.core.sequential_QMARK_(dispatch_map_or_seq)))){
return (new cljs.core.PersistentVector(null,1,(5),cljs.core.PersistentVector.EMPTY_NODE,[G__34383],null));
} else {
return G__34383;
}
})());
var chunk__34318 = null;
var count__34319 = (0);
var i__34320 = (0);
while(true){
if((i__34320 < count__34319)){
var map__34387 = chunk__34318.cljs$core$IIndexed$_nth$arity$2(null, i__34320);
var map__34387__$1 = cljs.core.__destructure_map(map__34387);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34387__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var timeout = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34387__$1,new cljs.core.Keyword(null,"timeout","timeout",-318625318));
var action = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34387__$1,new cljs.core.Keyword(null,"action","action",-811238024));
var event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34387__$1,new cljs.core.Keyword(null,"event","event",301435442));
if(cljs.core.truth_((function (){var fexpr__34392 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),null,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),null], null), null);
return (fexpr__34392.cljs$core$IFn$_invoke$arity$1 ? fexpr__34392.cljs$core$IFn$_invoke$arity$1(action) : fexpr__34392.call(null, action));
})())){
cancel_timeout(id);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(re_frame_fx.dispatch.deferred_actions,cljs.core.assoc,id,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"action","action",-811238024),action,new cljs.core.Keyword(null,"event","event",301435442),event,new cljs.core.Keyword(null,"timer","timer",-1266967739),setTimeout(((function (seq__34317,chunk__34318,count__34319,i__34320,map__34387,map__34387__$1,id,timeout,action,event,cancel_timeout,run_action){
return (function (){
cancel_timeout(id);

return run_action(action,event);
});})(seq__34317,chunk__34318,count__34319,i__34320,map__34387,map__34387__$1,id,timeout,action,event,cancel_timeout,run_action))
,timeout)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cancel","cancel",-1964088360),action)){
cancel_timeout(id);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"flush","flush",-1138711199),action)){
var temp__5823__auto___34528 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(re_frame_fx.dispatch.deferred_actions),id);
if(cljs.core.truth_(temp__5823__auto___34528)){
var map__34401_34534 = temp__5823__auto___34528;
var map__34401_34535__$1 = cljs.core.__destructure_map(map__34401_34534);
var action_34536__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34401_34535__$1,new cljs.core.Keyword(null,"action","action",-811238024));
var event_34537__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34401_34535__$1,new cljs.core.Keyword(null,"event","event",301435442));
cancel_timeout(id);

run_action(action_34536__$1,event_34537__$1);
} else {
}
} else {
throw Error([":dispatch-debounce invalid action ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(action)].join(''));

}
}
}


var G__34542 = seq__34317;
var G__34543 = chunk__34318;
var G__34544 = count__34319;
var G__34545 = (i__34320 + (1));
seq__34317 = G__34542;
chunk__34318 = G__34543;
count__34319 = G__34544;
i__34320 = G__34545;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__34317);
if(temp__5823__auto__){
var seq__34317__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__34317__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__34317__$1);
var G__34559 = cljs.core.chunk_rest(seq__34317__$1);
var G__34560 = c__5525__auto__;
var G__34561 = cljs.core.count(c__5525__auto__);
var G__34562 = (0);
seq__34317 = G__34559;
chunk__34318 = G__34560;
count__34319 = G__34561;
i__34320 = G__34562;
continue;
} else {
var map__34426 = cljs.core.first(seq__34317__$1);
var map__34426__$1 = cljs.core.__destructure_map(map__34426);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34426__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var timeout = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34426__$1,new cljs.core.Keyword(null,"timeout","timeout",-318625318));
var action = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34426__$1,new cljs.core.Keyword(null,"action","action",-811238024));
var event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34426__$1,new cljs.core.Keyword(null,"event","event",301435442));
if(cljs.core.truth_((function (){var fexpr__34456 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),null,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),null], null), null);
return (fexpr__34456.cljs$core$IFn$_invoke$arity$1 ? fexpr__34456.cljs$core$IFn$_invoke$arity$1(action) : fexpr__34456.call(null, action));
})())){
cancel_timeout(id);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(re_frame_fx.dispatch.deferred_actions,cljs.core.assoc,id,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"action","action",-811238024),action,new cljs.core.Keyword(null,"event","event",301435442),event,new cljs.core.Keyword(null,"timer","timer",-1266967739),setTimeout(((function (seq__34317,chunk__34318,count__34319,i__34320,map__34426,map__34426__$1,id,timeout,action,event,seq__34317__$1,temp__5823__auto__,cancel_timeout,run_action){
return (function (){
cancel_timeout(id);

return run_action(action,event);
});})(seq__34317,chunk__34318,count__34319,i__34320,map__34426,map__34426__$1,id,timeout,action,event,seq__34317__$1,temp__5823__auto__,cancel_timeout,run_action))
,timeout)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cancel","cancel",-1964088360),action)){
cancel_timeout(id);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"flush","flush",-1138711199),action)){
var temp__5823__auto___34578__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(re_frame_fx.dispatch.deferred_actions),id);
if(cljs.core.truth_(temp__5823__auto___34578__$1)){
var map__34481_34579 = temp__5823__auto___34578__$1;
var map__34481_34580__$1 = cljs.core.__destructure_map(map__34481_34579);
var action_34581__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34481_34580__$1,new cljs.core.Keyword(null,"action","action",-811238024));
var event_34582__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34481_34580__$1,new cljs.core.Keyword(null,"event","event",301435442));
cancel_timeout(id);

run_action(action_34581__$1,event_34582__$1);
} else {
}
} else {
throw Error([":dispatch-debounce invalid action ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(action)].join(''));

}
}
}


var G__34583 = cljs.core.next(seq__34317__$1);
var G__34584 = null;
var G__34585 = (0);
var G__34586 = (0);
seq__34317 = G__34583;
chunk__34318 = G__34584;
count__34319 = G__34585;
i__34320 = G__34586;
continue;
}
} else {
return null;
}
}
break;
}
});
re_frame.core.reg_fx(new cljs.core.Keyword(null,"dispatch-debounce","dispatch-debounce",-2065179020),re_frame_fx.dispatch.dispatch_debounce);

//# sourceMappingURL=re_frame_fx.dispatch.js.map
