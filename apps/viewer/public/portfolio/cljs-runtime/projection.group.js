goog.provide('projection.group');
projection.group.pos_after_group = (function projection$group$pos_after_group(pos,group_props,group_elements){
var _BANG_pos = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(pos);
var seq__33411_33431 = cljs.core.seq(group_elements);
var chunk__33412_33432 = null;
var count__33413_33433 = (0);
var i__33414_33434 = (0);
while(true){
if((i__33414_33434 < count__33413_33433)){
var vec__33423_33435 = chunk__33412_33432.cljs$core$IIndexed$_nth$arity$2(null, i__33414_33434);
var seq__33424_33436 = cljs.core.seq(vec__33423_33435);
var first__33425_33437 = cljs.core.first(seq__33424_33436);
var seq__33424_33438__$1 = cljs.core.next(seq__33424_33436);
var type_33439 = first__33425_33437;
var first__33425_33440__$1 = cljs.core.first(seq__33424_33438__$1);
var seq__33424_33441__$2 = cljs.core.next(seq__33424_33438__$1);
var props_33442 = first__33425_33440__$1;
var inner_elements_33443 = seq__33424_33441__$2;
var obstacle_pos_with_group_33444 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props_33442,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0))),new cljs.core.Keyword(null,"y","y",-1757859776),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props_33442,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)))], null);
var new_obstacle_props_33445 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(props_33442,new cljs.core.Keyword(null,"pos","pos",-864607220),obstacle_pos_with_group_33444);
var G__33426_33446 = type_33439;
var G__33426_33447__$1 = (((G__33426_33446 instanceof cljs.core.Keyword))?G__33426_33446.fqn:null);
switch (G__33426_33447__$1) {
case "group":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_pos,projection.group.pos_after_group,props_33442,inner_elements_33443);

break;
case "circle":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_pos,projection.circle.pos_after_circle,new_obstacle_props_33445);

break;
case "box":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_pos,projection.box.pos_after_box,new_obstacle_props_33445);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__33426_33447__$1)].join('')));

}


var G__33449 = seq__33411_33431;
var G__33450 = chunk__33412_33432;
var G__33451 = count__33413_33433;
var G__33452 = (i__33414_33434 + (1));
seq__33411_33431 = G__33449;
chunk__33412_33432 = G__33450;
count__33413_33433 = G__33451;
i__33414_33434 = G__33452;
continue;
} else {
var temp__5823__auto___33453 = cljs.core.seq(seq__33411_33431);
if(temp__5823__auto___33453){
var seq__33411_33454__$1 = temp__5823__auto___33453;
if(cljs.core.chunked_seq_QMARK_(seq__33411_33454__$1)){
var c__5525__auto___33455 = cljs.core.chunk_first(seq__33411_33454__$1);
var G__33456 = cljs.core.chunk_rest(seq__33411_33454__$1);
var G__33457 = c__5525__auto___33455;
var G__33458 = cljs.core.count(c__5525__auto___33455);
var G__33459 = (0);
seq__33411_33431 = G__33456;
chunk__33412_33432 = G__33457;
count__33413_33433 = G__33458;
i__33414_33434 = G__33459;
continue;
} else {
var vec__33427_33460 = cljs.core.first(seq__33411_33454__$1);
var seq__33428_33461 = cljs.core.seq(vec__33427_33460);
var first__33429_33462 = cljs.core.first(seq__33428_33461);
var seq__33428_33463__$1 = cljs.core.next(seq__33428_33461);
var type_33464 = first__33429_33462;
var first__33429_33465__$1 = cljs.core.first(seq__33428_33463__$1);
var seq__33428_33466__$2 = cljs.core.next(seq__33428_33463__$1);
var props_33467 = first__33429_33465__$1;
var inner_elements_33468 = seq__33428_33466__$2;
var obstacle_pos_with_group_33469 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props_33467,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0))),new cljs.core.Keyword(null,"y","y",-1757859776),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props_33467,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)))], null);
var new_obstacle_props_33470 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(props_33467,new cljs.core.Keyword(null,"pos","pos",-864607220),obstacle_pos_with_group_33469);
var G__33430_33471 = type_33464;
var G__33430_33472__$1 = (((G__33430_33471 instanceof cljs.core.Keyword))?G__33430_33471.fqn:null);
switch (G__33430_33472__$1) {
case "group":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_pos,projection.group.pos_after_group,props_33467,inner_elements_33468);

break;
case "circle":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_pos,projection.circle.pos_after_circle,new_obstacle_props_33470);

break;
case "box":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_pos,projection.box.pos_after_box,new_obstacle_props_33470);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__33430_33472__$1)].join('')));

}


var G__33474 = cljs.core.next(seq__33411_33454__$1);
var G__33475 = null;
var G__33476 = (0);
var G__33477 = (0);
seq__33411_33431 = G__33474;
chunk__33412_33432 = G__33475;
count__33413_33433 = G__33476;
i__33414_33434 = G__33477;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_pos);
});

//# sourceMappingURL=projection.group.js.map
