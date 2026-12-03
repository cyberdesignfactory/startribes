goog.provide('game.features.resource_creation');
game.features.resource_creation.distance_from_to = (function game$features$resource_creation$distance_from_to(pos_1,pos_2){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_1));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_1));
return Math.sqrt(((dx * dx) + (dy * dy)));
});
game.features.resource_creation.is_pos_within_circle_QMARK_ = (function game$features$resource_creation$is_pos_within_circle_QMARK_(pos,circle){
var distance_to_ship = game.features.resource_creation.distance_from_to(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(circle),pos);
var radius = new cljs.core.Keyword(null,"radius","radius",-2073122258).cljs$core$IFn$_invoke$arity$1(circle);
return (distance_to_ship <= radius);
});
game.features.resource_creation.is_pos_within_box_QMARK_ = (function game$features$resource_creation$is_pos_within_box_QMARK_(pos,box){
var x = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0));
var y = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0));
var half_w = (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"w","w",354169001)], null)) / (2));
var half_h = (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"h","h",1109658740)], null)) / (2));
return (((new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos) >= (x - half_w))) && ((((new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos) <= (x + half_w))) && ((((new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos) >= (y - half_h))) && ((new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos) <= (y + half_h))))))));
});
game.features.resource_creation.is_pos_within_group_QMARK_ = (function game$features$resource_creation$is_pos_within_group_QMARK_(pos,group_props,group_elements){
var _BANG_within_group_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var seq__35028_35405 = cljs.core.seq(group_elements);
var chunk__35029_35406 = null;
var count__35030_35407 = (0);
var i__35031_35408 = (0);
while(true){
if((i__35031_35408 < count__35030_35407)){
var vec__35134_35409 = chunk__35029_35406.cljs$core$IIndexed$_nth$arity$2(null, i__35031_35408);
var seq__35135_35410 = cljs.core.seq(vec__35134_35409);
var first__35136_35411 = cljs.core.first(seq__35135_35410);
var seq__35135_35412__$1 = cljs.core.next(seq__35135_35410);
var type_35413 = first__35136_35411;
var first__35136_35414__$1 = cljs.core.first(seq__35135_35412__$1);
var seq__35135_35415__$2 = cljs.core.next(seq__35135_35412__$1);
var props_35416 = first__35136_35414__$1;
var inner_elements_35417 = seq__35135_35415__$2;
if(cljs.core.truth_((function (){var G__35138 = type_35413;
var G__35138__$1 = (((G__35138 instanceof cljs.core.Keyword))?G__35138.fqn:null);
switch (G__35138__$1) {
case "circle":
return game.features.resource_creation.is_pos_within_circle_QMARK_(pos,props_35416);

break;
case "box":
return game.features.resource_creation.is_pos_within_box_QMARK_(pos,props_35416);

break;
case "group":
return (game.features.resource_creation.is_pos_within_group_QMARK_.cljs$core$IFn$_invoke$arity$3 ? game.features.resource_creation.is_pos_within_group_QMARK_.cljs$core$IFn$_invoke$arity$3(pos,props_35416,inner_elements_35417) : game.features.resource_creation.is_pos_within_group_QMARK_.call(null, pos,props_35416,inner_elements_35417));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35138__$1)].join('')));

}
})())){
cljs.core.reset_BANG_(_BANG_within_group_QMARK_,true);
} else {
}


var G__35455 = seq__35028_35405;
var G__35456 = chunk__35029_35406;
var G__35457 = count__35030_35407;
var G__35458 = (i__35031_35408 + (1));
seq__35028_35405 = G__35455;
chunk__35029_35406 = G__35456;
count__35030_35407 = G__35457;
i__35031_35408 = G__35458;
continue;
} else {
var temp__5823__auto___35459 = cljs.core.seq(seq__35028_35405);
if(temp__5823__auto___35459){
var seq__35028_35460__$1 = temp__5823__auto___35459;
if(cljs.core.chunked_seq_QMARK_(seq__35028_35460__$1)){
var c__5525__auto___35495 = cljs.core.chunk_first(seq__35028_35460__$1);
var G__35508 = cljs.core.chunk_rest(seq__35028_35460__$1);
var G__35509 = c__5525__auto___35495;
var G__35510 = cljs.core.count(c__5525__auto___35495);
var G__35511 = (0);
seq__35028_35405 = G__35508;
chunk__35029_35406 = G__35509;
count__35030_35407 = G__35510;
i__35031_35408 = G__35511;
continue;
} else {
var vec__35143_35515 = cljs.core.first(seq__35028_35460__$1);
var seq__35144_35516 = cljs.core.seq(vec__35143_35515);
var first__35145_35517 = cljs.core.first(seq__35144_35516);
var seq__35144_35518__$1 = cljs.core.next(seq__35144_35516);
var type_35519 = first__35145_35517;
var first__35145_35520__$1 = cljs.core.first(seq__35144_35518__$1);
var seq__35144_35521__$2 = cljs.core.next(seq__35144_35518__$1);
var props_35522 = first__35145_35520__$1;
var inner_elements_35523 = seq__35144_35521__$2;
if(cljs.core.truth_((function (){var G__35146 = type_35519;
var G__35146__$1 = (((G__35146 instanceof cljs.core.Keyword))?G__35146.fqn:null);
switch (G__35146__$1) {
case "circle":
return game.features.resource_creation.is_pos_within_circle_QMARK_(pos,props_35522);

break;
case "box":
return game.features.resource_creation.is_pos_within_box_QMARK_(pos,props_35522);

break;
case "group":
return (game.features.resource_creation.is_pos_within_group_QMARK_.cljs$core$IFn$_invoke$arity$3 ? game.features.resource_creation.is_pos_within_group_QMARK_.cljs$core$IFn$_invoke$arity$3(pos,props_35522,inner_elements_35523) : game.features.resource_creation.is_pos_within_group_QMARK_.call(null, pos,props_35522,inner_elements_35523));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35146__$1)].join('')));

}
})())){
cljs.core.reset_BANG_(_BANG_within_group_QMARK_,true);
} else {
}


var G__35545 = cljs.core.next(seq__35028_35460__$1);
var G__35546 = null;
var G__35547 = (0);
var G__35548 = (0);
seq__35028_35405 = G__35545;
chunk__35029_35406 = G__35546;
count__35030_35407 = G__35547;
i__35031_35408 = G__35548;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_within_group_QMARK_);
});
game.features.resource_creation.is_pos_within_terrain_QMARK_ = (function game$features$resource_creation$is_pos_within_terrain_QMARK_(pos,terrain){
var _BANG_within_terrain_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var vec__35220 = terrain;
var seq__35221 = cljs.core.seq(vec__35220);
var first__35222 = cljs.core.first(seq__35221);
var seq__35221__$1 = cljs.core.next(seq__35221);
var _ = first__35222;
var first__35222__$1 = cljs.core.first(seq__35221__$1);
var seq__35221__$2 = cljs.core.next(seq__35221__$1);
var props = first__35222__$1;
var elements = seq__35221__$2;
if(cljs.core.truth_(game.features.resource_creation.is_pos_within_group_QMARK_(pos,props,elements))){
cljs.core.reset_BANG_(_BANG_within_terrain_QMARK_,true);
} else {
}

return cljs.core.deref(_BANG_within_terrain_QMARK_);
});
game.features.resource_creation.random_pos_not_in_terrain = (function game$features$resource_creation$random_pos_not_in_terrain(terrain){
var _BANG_x = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((cljs.core.rand.cljs$core$IFn$_invoke$arity$1(2400.0) - 1200.0));
var _BANG_y = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((cljs.core.rand.cljs$core$IFn$_invoke$arity$1(1600.0) - 800.0));
while(true){
if(cljs.core.truth_(game.features.resource_creation.is_pos_within_terrain_QMARK_(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.deref(_BANG_x),new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core.deref(_BANG_y)], null),terrain))){
cljs.core.reset_BANG_(_BANG_x,(cljs.core.rand.cljs$core$IFn$_invoke$arity$1(2400.0) - 1200.0));

cljs.core.reset_BANG_(_BANG_y,(cljs.core.rand.cljs$core$IFn$_invoke$arity$1(1600.0) - 800.0));

continue;
} else {
}
break;
}

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.deref(_BANG_x),new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core.deref(_BANG_y)], null);
});
game.features.resource_creation.resource_creation = (function game$features$resource_creation$resource_creation(world,t){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(world,new cljs.core.Keyword(null,"grades","grades",256841857),(function (grades){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__35366){
var vec__35369 = p__35366;
var grade_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35369,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35369,(1),null);
var amount_of_grade = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.vals(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade))));
var min_amount = cljs.core.get.cljs$core$IFn$_invoke$arity$3(grade,new cljs.core.Keyword(null,"min","min",444991522),(0));
var amount_needed = (function (){var x__5087__auto__ = (0);
var y__5088__auto__ = (min_amount - amount_of_grade);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var new_resources = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (n){
var resource_id = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_pos = game.features.resource_creation.random_pos_not_in_terrain(new cljs.core.Keyword(null,"terrain","terrain",704966005).cljs$core$IFn$_invoke$arity$1(world));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [resource_id,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),resource_pos,new cljs.core.Keyword(null,"amount","amount",364489504),(1)], null)], null);
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(amount_needed)));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [grade_id,cljs.core.update.cljs$core$IFn$_invoke$arity$4(grade,new cljs.core.Keyword(null,"resources","resources",1632806811),cljs.core.merge,new_resources)], null);
}),grades));
}));
});

//# sourceMappingURL=game.features.resource_creation.js.map
