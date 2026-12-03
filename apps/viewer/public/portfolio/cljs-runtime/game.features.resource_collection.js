goog.provide('game.features.resource_collection');
game.features.resource_collection.tribe_grades = (function game$features$resource_collection$tribe_grades(tribe_id){
var G__35043 = tribe_id;
var G__35043__$1 = (((G__35043 instanceof cljs.core.Keyword))?G__35043.fqn:null);
switch (G__35043__$1) {
case "r":
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"b","b",1482224470),new cljs.core.Keyword(null,"br","br",934104792),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"ry","ry",-334598563),new cljs.core.Keyword(null,"y","y",-1757859776)], null);

break;
case "y":
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"ry","ry",-334598563),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"yg","yg",1636711723),new cljs.core.Keyword(null,"g","g",1738089905)], null);

break;
case "g":
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"yg","yg",1636711723),new cljs.core.Keyword(null,"g","g",1738089905),new cljs.core.Keyword(null,"gb","gb",1226072392),new cljs.core.Keyword(null,"b","b",1482224470)], null);

break;
case "b":
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"g","g",1738089905),new cljs.core.Keyword(null,"gb","gb",1226072392),new cljs.core.Keyword(null,"b","b",1482224470),new cljs.core.Keyword(null,"br","br",934104792),new cljs.core.Keyword(null,"r","r",-471384190)], null);

break;
default:
return cljs.core.PersistentVector.EMPTY;

}
});
game.features.resource_collection.resource_ship_collisions = (function game$features$resource_collection$resource_ship_collisions(world){
return cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__35050_SHARP_){
return (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(p1__35050_SHARP_,(4)) < 28.0);
}),(function (){var iter__5480__auto__ = (function game$features$resource_collection$resource_ship_collisions_$_iter__35062(s__35063){
return (new cljs.core.LazySeq(null,(function (){
var s__35063__$1 = s__35063;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__35063__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__35075 = cljs.core.first(xs__6383__auto__);
var grade_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35075,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35075,(1),null);
var iterys__5476__auto__ = ((function (s__35063__$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__){
return (function game$features$resource_collection$resource_ship_collisions_$_iter__35062_$_iter__35064(s__35065){
return (new cljs.core.LazySeq(null,((function (s__35063__$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__){
return (function (){
var s__35065__$1 = s__35065;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__35065__$1);
if(temp__5823__auto____$1){
var xs__6383__auto____$1 = temp__5823__auto____$1;
var vec__35079 = cljs.core.first(xs__6383__auto____$1);
var res_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35079,(0),null);
var res = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35079,(1),null);
var iterys__5476__auto__ = ((function (s__35065__$1,s__35063__$1,vec__35079,res_id,res,xs__6383__auto____$1,temp__5823__auto____$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__){
return (function game$features$resource_collection$resource_ship_collisions_$_iter__35062_$_iter__35064_$_iter__35066(s__35067){
return (new cljs.core.LazySeq(null,((function (s__35065__$1,s__35063__$1,vec__35079,res_id,res,xs__6383__auto____$1,temp__5823__auto____$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__){
return (function (){
var s__35067__$1 = s__35067;
while(true){
var temp__5823__auto____$2 = cljs.core.seq(s__35067__$1);
if(temp__5823__auto____$2){
var xs__6383__auto____$2 = temp__5823__auto____$2;
var vec__35086 = cljs.core.first(xs__6383__auto____$2);
var tribe_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35086,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35086,(1),null);
var iterys__5476__auto__ = ((function (s__35067__$1,s__35065__$1,s__35063__$1,vec__35086,tribe_id,tribe,xs__6383__auto____$2,temp__5823__auto____$2,vec__35079,res_id,res,xs__6383__auto____$1,temp__5823__auto____$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__){
return (function game$features$resource_collection$resource_ship_collisions_$_iter__35062_$_iter__35064_$_iter__35066_$_iter__35068(s__35069){
return (new cljs.core.LazySeq(null,((function (s__35067__$1,s__35065__$1,s__35063__$1,vec__35086,tribe_id,tribe,xs__6383__auto____$2,temp__5823__auto____$2,vec__35079,res_id,res,xs__6383__auto____$1,temp__5823__auto____$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__){
return (function (){
var s__35069__$1 = s__35069;
while(true){
var temp__5823__auto____$3 = cljs.core.seq(s__35069__$1);
if(temp__5823__auto____$3){
var s__35069__$2 = temp__5823__auto____$3;
if(cljs.core.chunked_seq_QMARK_(s__35069__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__35069__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__35071 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__35070 = (0);
while(true){
if((i__35070 < size__5479__auto__)){
var vec__35131 = cljs.core._nth(c__5478__auto__,i__35070);
var ship_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35131,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35131,(1),null);
cljs.core.chunk_append(b__35071,(function (){var res_pos = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(res);
var ship_pos = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [grade_id,res_id,tribe_id,ship_id,game.features.shared.distance_from_to(res_pos,ship_pos)], null);
})());

var G__35561 = (i__35070 + (1));
i__35070 = G__35561;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__35071),game$features$resource_collection$resource_ship_collisions_$_iter__35062_$_iter__35064_$_iter__35066_$_iter__35068(cljs.core.chunk_rest(s__35069__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__35071),null);
}
} else {
var vec__35148 = cljs.core.first(s__35069__$2);
var ship_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35148,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35148,(1),null);
return cljs.core.cons((function (){var res_pos = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(res);
var ship_pos = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [grade_id,res_id,tribe_id,ship_id,game.features.shared.distance_from_to(res_pos,ship_pos)], null);
})(),game$features$resource_collection$resource_ship_collisions_$_iter__35062_$_iter__35064_$_iter__35066_$_iter__35068(cljs.core.rest(s__35069__$2)));
}
} else {
return null;
}
break;
}
});})(s__35067__$1,s__35065__$1,s__35063__$1,vec__35086,tribe_id,tribe,xs__6383__auto____$2,temp__5823__auto____$2,vec__35079,res_id,res,xs__6383__auto____$1,temp__5823__auto____$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__))
,null,null));
});})(s__35067__$1,s__35065__$1,s__35063__$1,vec__35086,tribe_id,tribe,xs__6383__auto____$2,temp__5823__auto____$2,vec__35079,res_id,res,xs__6383__auto____$1,temp__5823__auto____$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,game$features$resource_collection$resource_ship_collisions_$_iter__35062_$_iter__35064_$_iter__35066(cljs.core.rest(s__35067__$1)));
} else {
var G__35571 = cljs.core.rest(s__35067__$1);
s__35067__$1 = G__35571;
continue;
}
} else {
return null;
}
break;
}
});})(s__35065__$1,s__35063__$1,vec__35079,res_id,res,xs__6383__auto____$1,temp__5823__auto____$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__))
,null,null));
});})(s__35065__$1,s__35063__$1,vec__35079,res_id,res,xs__6383__auto____$1,temp__5823__auto____$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,game$features$resource_collection$resource_ship_collisions_$_iter__35062_$_iter__35064(cljs.core.rest(s__35065__$1)));
} else {
var G__35575 = cljs.core.rest(s__35065__$1);
s__35065__$1 = G__35575;
continue;
}
} else {
return null;
}
break;
}
});})(s__35063__$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__))
,null,null));
});})(s__35063__$1,vec__35075,grade_id,grade,xs__6383__auto__,temp__5823__auto__))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,game$features$resource_collection$resource_ship_collisions_$_iter__35062(cljs.core.rest(s__35063__$1)));
} else {
var G__35582 = cljs.core.rest(s__35063__$1);
s__35063__$1 = G__35582;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"grades","grades",256841857).cljs$core$IFn$_invoke$arity$1(world));
})());
});
game.features.resource_collection.update_resource = (function game$features$resource_collection$update_resource(p__35264,tribe,world,collisions){
var vec__35266 = p__35264;
var resource_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35266,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35266,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [resource_id,resource], null);
});
game.features.resource_collection.update_ship = (function game$features$resource_collection$update_ship(p__35280,tribe,world,collisions){
var vec__35282 = p__35280;
var ship_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35282,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35282,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_id,ship], null);
});
game.features.resource_collection.resource_collection = (function game$features$resource_collection$resource_collection(world,t){
var collisions = game.features.resource_collection.resource_ship_collisions(world);
var _BANG_world = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(world);
var seq__35291_35604 = cljs.core.seq(collisions);
var chunk__35292_35605 = null;
var count__35293_35606 = (0);
var i__35294_35607 = (0);
while(true){
if((i__35294_35607 < count__35293_35606)){
var vec__35394_35611 = chunk__35292_35605.cljs$core$IIndexed$_nth$arity$2(null, i__35294_35607);
var grade_id_35612 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35394_35611,(0),null);
var res_id_35613 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35394_35611,(1),null);
var tribe_id_35614 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35394_35611,(2),null);
var ship_id_35615 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35394_35611,(3),null);
var amount_35619 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_35612,new cljs.core.Keyword(null,"resources","resources",1632806811),res_id_35613,new cljs.core.Keyword(null,"amount","amount",364489504)], null));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_35612,new cljs.core.Keyword(null,"resources","resources",1632806811)], null),((function (seq__35291_35604,chunk__35292_35605,count__35293_35606,i__35294_35607,amount_35619,vec__35394_35611,grade_id_35612,res_id_35613,tribe_id_35614,ship_id_35615,collisions,_BANG_world){
return (function (p1__35287_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__35287_SHARP_,res_id_35613);
});})(seq__35291_35604,chunk__35292_35605,count__35293_35606,i__35294_35607,amount_35619,vec__35394_35611,grade_id_35612,res_id_35613,tribe_id_35614,ship_id_35615,collisions,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_35614,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_35615,new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_35612], null),((function (seq__35291_35604,chunk__35292_35605,count__35293_35606,i__35294_35607,amount_35619,vec__35394_35611,grade_id_35612,res_id_35613,tribe_id_35614,ship_id_35615,collisions,_BANG_world){
return (function (p1__35288_SHARP_){
return ((((p1__35288_SHARP_ == null))?(0):p1__35288_SHARP_) + amount_35619);
});})(seq__35291_35604,chunk__35292_35605,count__35293_35606,i__35294_35607,amount_35619,vec__35394_35611,grade_id_35612,res_id_35613,tribe_id_35614,ship_id_35615,collisions,_BANG_world))
);


var G__35626 = seq__35291_35604;
var G__35627 = chunk__35292_35605;
var G__35628 = count__35293_35606;
var G__35629 = (i__35294_35607 + (1));
seq__35291_35604 = G__35626;
chunk__35292_35605 = G__35627;
count__35293_35606 = G__35628;
i__35294_35607 = G__35629;
continue;
} else {
var temp__5823__auto___35634 = cljs.core.seq(seq__35291_35604);
if(temp__5823__auto___35634){
var seq__35291_35639__$1 = temp__5823__auto___35634;
if(cljs.core.chunked_seq_QMARK_(seq__35291_35639__$1)){
var c__5525__auto___35641 = cljs.core.chunk_first(seq__35291_35639__$1);
var G__35642 = cljs.core.chunk_rest(seq__35291_35639__$1);
var G__35643 = c__5525__auto___35641;
var G__35644 = cljs.core.count(c__5525__auto___35641);
var G__35645 = (0);
seq__35291_35604 = G__35642;
chunk__35292_35605 = G__35643;
count__35293_35606 = G__35644;
i__35294_35607 = G__35645;
continue;
} else {
var vec__35430_35646 = cljs.core.first(seq__35291_35639__$1);
var grade_id_35647 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35430_35646,(0),null);
var res_id_35648 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35430_35646,(1),null);
var tribe_id_35649 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35430_35646,(2),null);
var ship_id_35650 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35430_35646,(3),null);
var amount_35667 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_35647,new cljs.core.Keyword(null,"resources","resources",1632806811),res_id_35648,new cljs.core.Keyword(null,"amount","amount",364489504)], null));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_35647,new cljs.core.Keyword(null,"resources","resources",1632806811)], null),((function (seq__35291_35604,chunk__35292_35605,count__35293_35606,i__35294_35607,amount_35667,vec__35430_35646,grade_id_35647,res_id_35648,tribe_id_35649,ship_id_35650,seq__35291_35639__$1,temp__5823__auto___35634,collisions,_BANG_world){
return (function (p1__35287_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__35287_SHARP_,res_id_35648);
});})(seq__35291_35604,chunk__35292_35605,count__35293_35606,i__35294_35607,amount_35667,vec__35430_35646,grade_id_35647,res_id_35648,tribe_id_35649,ship_id_35650,seq__35291_35639__$1,temp__5823__auto___35634,collisions,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_35649,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_35650,new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_35647], null),((function (seq__35291_35604,chunk__35292_35605,count__35293_35606,i__35294_35607,amount_35667,vec__35430_35646,grade_id_35647,res_id_35648,tribe_id_35649,ship_id_35650,seq__35291_35639__$1,temp__5823__auto___35634,collisions,_BANG_world){
return (function (p1__35288_SHARP_){
return ((((p1__35288_SHARP_ == null))?(0):p1__35288_SHARP_) + amount_35667);
});})(seq__35291_35604,chunk__35292_35605,count__35293_35606,i__35294_35607,amount_35667,vec__35430_35646,grade_id_35647,res_id_35648,tribe_id_35649,ship_id_35650,seq__35291_35639__$1,temp__5823__auto___35634,collisions,_BANG_world))
);


var G__35687 = cljs.core.next(seq__35291_35639__$1);
var G__35688 = null;
var G__35689 = (0);
var G__35690 = (0);
seq__35291_35604 = G__35687;
chunk__35292_35605 = G__35688;
count__35293_35606 = G__35689;
i__35294_35607 = G__35690;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_world);
});

//# sourceMappingURL=game.features.resource_collection.js.map
