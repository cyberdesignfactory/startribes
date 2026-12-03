goog.provide('worlds.boxes');
worlds.boxes.boxes_terrain = (function worlds$boxes$boxes_terrain(p__33924){
var map__33925 = p__33924;
var map__33925__$1 = cljs.core.__destructure_map(map__33925);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33925__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((-3) * (240)),new cljs.core.Keyword(null,"y","y",-1757859776),((-3) * (240))], null)], null)], null),(function (){var iter__5480__auto__ = (function worlds$boxes$boxes_terrain_$_iter__33927(s__33928){
return (new cljs.core.LazySeq(null,(function (){
var s__33928__$1 = s__33928;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33928__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var ix = cljs.core.first(xs__6383__auto__);
var iterys__5476__auto__ = ((function (s__33928__$1,ix,xs__6383__auto__,temp__5823__auto__,map__33925,map__33925__$1,t){
return (function worlds$boxes$boxes_terrain_$_iter__33927_$_iter__33929(s__33930){
return (new cljs.core.LazySeq(null,((function (s__33928__$1,ix,xs__6383__auto__,temp__5823__auto__,map__33925,map__33925__$1,t){
return (function (){
var s__33930__$1 = s__33930;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__33930__$1);
if(temp__5823__auto____$1){
var s__33930__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__33930__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33930__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33932 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33931 = (0);
while(true){
if((i__33931 < size__5479__auto__)){
var iy = cljs.core._nth(c__5478__auto__,i__33931);
cljs.core.chunk_append(b__33932,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((240) * ix),new cljs.core.Keyword(null,"y","y",-1757859776),((240) * iy)], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(120),new cljs.core.Keyword(null,"h","h",1109658740),(120)], null)], null)], null));

var G__33970 = (i__33931 + (1));
i__33931 = G__33970;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33932),worlds$boxes$boxes_terrain_$_iter__33927_$_iter__33929(cljs.core.chunk_rest(s__33930__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33932),null);
}
} else {
var iy = cljs.core.first(s__33930__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((240) * ix),new cljs.core.Keyword(null,"y","y",-1757859776),((240) * iy)], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(120),new cljs.core.Keyword(null,"h","h",1109658740),(120)], null)], null)], null),worlds$boxes$boxes_terrain_$_iter__33927_$_iter__33929(cljs.core.rest(s__33930__$2)));
}
} else {
return null;
}
break;
}
});})(s__33928__$1,ix,xs__6383__auto__,temp__5823__auto__,map__33925,map__33925__$1,t))
,null,null));
});})(s__33928__$1,ix,xs__6383__auto__,temp__5823__auto__,map__33925,map__33925__$1,t))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1((8))));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,worlds$boxes$boxes_terrain_$_iter__33927(cljs.core.rest(s__33928__$1)));
} else {
var G__33975 = cljs.core.rest(s__33928__$1);
s__33928__$1 = G__33975;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1((8)));
})());
});
worlds.boxes.simple_ship = (function worlds$boxes$simple_ship(){
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(600),new cljs.core.Keyword(null,"y","y",-1757859776),(-900)], null),new cljs.core.Keyword(null,"rot","rot",757545242),0.25,new cljs.core.Keyword(null,"controls","controls",1340701452),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"thrust","thrust",651754168),0.0,new cljs.core.Keyword(null,"rudder","rudder",1071257290),0.0], null),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destroyer","destroyer",-1219621984),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"heavy","heavy",2126165008),new cljs.core.Keyword(null,"weapons","weapons",-1983639898),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"neutron-cannon","neutron-cannon",1030049652),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"megatons","megatons",-2102837507),(16)], null)], null)], null);
});
worlds.boxes.simple_boxes_world = (function worlds$boxes$simple_boxes_world(p__33963){
var map__33965 = p__33963;
var map__33965__$1 = cljs.core.__destructure_map(map__33965);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33965__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"t","t",-1397832519),t,new cljs.core.Keyword(null,"grades","grades",256841857),worlds.shared.simple_grades(),new cljs.core.Keyword(null,"tribes","tribes",2033849150),worlds.shared.simple_tribes(),new cljs.core.Keyword(null,"terrain","terrain",704966005),worlds.boxes.boxes_terrain(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"t","t",-1397832519),t], null))], null);
});

//# sourceMappingURL=worlds.boxes.js.map
