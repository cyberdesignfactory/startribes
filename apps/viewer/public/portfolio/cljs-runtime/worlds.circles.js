goog.provide('worlds.circles');
worlds.circles.circles_terrain = (function worlds$circles$circles_terrain(p__33810){
var map__33811 = p__33810;
var map__33811__$1 = cljs.core.__destructure_map(map__33811);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33811__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((-3) * (240)),new cljs.core.Keyword(null,"y","y",-1757859776),((-3) * (240))], null)], null)], null),(function (){var iter__5480__auto__ = (function worlds$circles$circles_terrain_$_iter__33812(s__33813){
return (new cljs.core.LazySeq(null,(function (){
var s__33813__$1 = s__33813;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33813__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var ix = cljs.core.first(xs__6383__auto__);
var iterys__5476__auto__ = ((function (s__33813__$1,ix,xs__6383__auto__,temp__5823__auto__,map__33811,map__33811__$1,t){
return (function worlds$circles$circles_terrain_$_iter__33812_$_iter__33814(s__33815){
return (new cljs.core.LazySeq(null,((function (s__33813__$1,ix,xs__6383__auto__,temp__5823__auto__,map__33811,map__33811__$1,t){
return (function (){
var s__33815__$1 = s__33815;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__33815__$1);
if(temp__5823__auto____$1){
var s__33815__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__33815__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33815__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33817 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33816 = (0);
while(true){
if((i__33816 < size__5479__auto__)){
var iy = cljs.core._nth(c__5478__auto__,i__33816);
cljs.core.chunk_append(b__33817,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((240) * ix),new cljs.core.Keyword(null,"y","y",-1757859776),((240) * iy)], null),new cljs.core.Keyword(null,"radius","radius",-2073122258),(60)], null)], null));

var G__33851 = (i__33816 + (1));
i__33816 = G__33851;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33817),worlds$circles$circles_terrain_$_iter__33812_$_iter__33814(cljs.core.chunk_rest(s__33815__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33817),null);
}
} else {
var iy = cljs.core.first(s__33815__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((240) * ix),new cljs.core.Keyword(null,"y","y",-1757859776),((240) * iy)], null),new cljs.core.Keyword(null,"radius","radius",-2073122258),(60)], null)], null),worlds$circles$circles_terrain_$_iter__33812_$_iter__33814(cljs.core.rest(s__33815__$2)));
}
} else {
return null;
}
break;
}
});})(s__33813__$1,ix,xs__6383__auto__,temp__5823__auto__,map__33811,map__33811__$1,t))
,null,null));
});})(s__33813__$1,ix,xs__6383__auto__,temp__5823__auto__,map__33811,map__33811__$1,t))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1((8))));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,worlds$circles$circles_terrain_$_iter__33812(cljs.core.rest(s__33813__$1)));
} else {
var G__33866 = cljs.core.rest(s__33813__$1);
s__33813__$1 = G__33866;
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
worlds.circles.simple_circles_world = (function worlds$circles$simple_circles_world(p__33836){
var map__33837 = p__33836;
var map__33837__$1 = cljs.core.__destructure_map(map__33837);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33837__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"t","t",-1397832519),t,new cljs.core.Keyword(null,"grades","grades",256841857),worlds.shared.simple_grades(),new cljs.core.Keyword(null,"tribes","tribes",2033849150),worlds.shared.simple_tribes(),new cljs.core.Keyword(null,"terrain","terrain",704966005),worlds.circles.circles_terrain(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"t","t",-1397832519),t], null))], null);
});

//# sourceMappingURL=worlds.circles.js.map
