goog.provide('worlds.rob');
worlds.rob.simple_ship = (function worlds$rob$simple_ship(){
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(900),new cljs.core.Keyword(null,"y","y",-1757859776),(-900)], null),new cljs.core.Keyword(null,"rot","rot",757545242),0.25,new cljs.core.Keyword(null,"controls","controls",1340701452),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"thrust","thrust",651754168),0.0,new cljs.core.Keyword(null,"rudder","rudder",1071257290),0.0], null),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destroyer","destroyer",-1219621984),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"heavy","heavy",2126165008),new cljs.core.Keyword(null,"weapons","weapons",-1983639898),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"neutron-cannon","neutron-cannon",1030049652),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"megatons","megatons",-2102837507),(16)], null)], null)], null);
});
worlds.rob.simple_terrain = (function worlds$rob$simple_terrain(p__34849){
var map__34850 = p__34849;
var map__34850__$1 = cljs.core.__destructure_map(map__34850);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34850__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(100),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((180) + ((360) * (0))),new cljs.core.Keyword(null,"y","y",-1757859776),((180) + ((360) * (0)))], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(120),new cljs.core.Keyword(null,"h","h",1109658740),(120)], null)], null)], null)], null)], null);
});
worlds.rob.boxes_terrain = (function worlds$rob$boxes_terrain(p__34859){
var map__34860 = p__34859;
var map__34860__$1 = cljs.core.__destructure_map(map__34860);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34860__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((-3) * (240)),new cljs.core.Keyword(null,"y","y",-1757859776),((-3) * (240))], null)], null)], null),(function (){var iter__5480__auto__ = (function worlds$rob$boxes_terrain_$_iter__34864(s__34865){
return (new cljs.core.LazySeq(null,(function (){
var s__34865__$1 = s__34865;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34865__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var ix = cljs.core.first(xs__6383__auto__);
var iterys__5476__auto__ = ((function (s__34865__$1,ix,xs__6383__auto__,temp__5823__auto__,map__34860,map__34860__$1,t){
return (function worlds$rob$boxes_terrain_$_iter__34864_$_iter__34866(s__34867){
return (new cljs.core.LazySeq(null,((function (s__34865__$1,ix,xs__6383__auto__,temp__5823__auto__,map__34860,map__34860__$1,t){
return (function (){
var s__34867__$1 = s__34867;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34867__$1);
if(temp__5823__auto____$1){
var s__34867__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34867__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34867__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34869 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34868 = (0);
while(true){
if((i__34868 < size__5479__auto__)){
var iy = cljs.core._nth(c__5478__auto__,i__34868);
cljs.core.chunk_append(b__34869,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((240) * ix),new cljs.core.Keyword(null,"y","y",-1757859776),((240) * iy)], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(120),new cljs.core.Keyword(null,"h","h",1109658740),(120)], null)], null)], null));

var G__34963 = (i__34868 + (1));
i__34868 = G__34963;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34869),worlds$rob$boxes_terrain_$_iter__34864_$_iter__34866(cljs.core.chunk_rest(s__34867__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34869),null);
}
} else {
var iy = cljs.core.first(s__34867__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((240) * ix),new cljs.core.Keyword(null,"y","y",-1757859776),((240) * iy)], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(120),new cljs.core.Keyword(null,"h","h",1109658740),(120)], null)], null)], null),worlds$rob$boxes_terrain_$_iter__34864_$_iter__34866(cljs.core.rest(s__34867__$2)));
}
} else {
return null;
}
break;
}
});})(s__34865__$1,ix,xs__6383__auto__,temp__5823__auto__,map__34860,map__34860__$1,t))
,null,null));
});})(s__34865__$1,ix,xs__6383__auto__,temp__5823__auto__,map__34860,map__34860__$1,t))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1((7))));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,worlds$rob$boxes_terrain_$_iter__34864(cljs.core.rest(s__34865__$1)));
} else {
var G__34998 = cljs.core.rest(s__34865__$1);
s__34865__$1 = G__34998;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1((7)));
})());
});
worlds.rob.simple_rob_world = (function worlds$rob$simple_rob_world(p__34914){
var map__34916 = p__34914;
var map__34916__$1 = cljs.core.__destructure_map(map__34916);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34916__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var instances = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"nw","nw",487743706),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(-600),new cljs.core.Keyword(null,"y","y",-1757859776),(-600)], null),new cljs.core.Keyword(null,"scale","scale",-230427353),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(1),new cljs.core.Keyword(null,"y","y",-1757859776),(1)], null)], null),new cljs.core.Keyword(null,"ne","ne",-1792628743),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(600),new cljs.core.Keyword(null,"y","y",-1757859776),(-600)], null),new cljs.core.Keyword(null,"scale","scale",-230427353),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(1),new cljs.core.Keyword(null,"y","y",-1757859776),(1)], null)], null),new cljs.core.Keyword(null,"sw","sw",833113913),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(-600),new cljs.core.Keyword(null,"y","y",-1757859776),(600)], null),new cljs.core.Keyword(null,"scale","scale",-230427353),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(1),new cljs.core.Keyword(null,"y","y",-1757859776),(1)], null)], null),new cljs.core.Keyword(null,"se","se",-1419643721),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(600),new cljs.core.Keyword(null,"y","y",-1757859776),(600)], null),new cljs.core.Keyword(null,"scale","scale",-230427353),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(1),new cljs.core.Keyword(null,"y","y",-1757859776),(1)], null)], null)], null);
return worlds.helpers.merge.merge_worlds(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"t","t",-1397832519),t,new cljs.core.Keyword(null,"grades","grades",256841857),worlds.shared.simple_grades(),new cljs.core.Keyword(null,"tribes","tribes",2033849150),worlds.shared.simple_tribes(),new cljs.core.Keyword(null,"terrain","terrain",704966005),worlds.rob.simple_terrain(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"t","t",-1397832519),t], null))], null)], null));
});

//# sourceMappingURL=worlds.rob.js.map
