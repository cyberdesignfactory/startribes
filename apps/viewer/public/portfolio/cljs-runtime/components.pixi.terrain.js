goog.provide('components.pixi.terrain');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.terrain.pixi_group = (function components$pixi$terrain$pixi_group(group_props,elements){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),0.0),new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),0.0)], null),(function (){var iter__5480__auto__ = (function components$pixi$terrain$pixi_group_$_iter__33219(s__33220){
return (new cljs.core.LazySeq(null,(function (){
var s__33220__$1 = s__33220;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33220__$1);
if(temp__5823__auto__){
var s__33220__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__33220__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33220__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33222 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33221 = (0);
while(true){
if((i__33221 < size__5479__auto__)){
var vec__33223 = cljs.core._nth(c__5478__auto__,i__33221);
var seq__33224 = cljs.core.seq(vec__33223);
var first__33225 = cljs.core.first(seq__33224);
var seq__33224__$1 = cljs.core.next(seq__33224);
var type = first__33225;
var first__33225__$1 = cljs.core.first(seq__33224__$1);
var seq__33224__$2 = cljs.core.next(seq__33224__$1);
var props = first__33225__$1;
var inner_elements = seq__33224__$2;
cljs.core.chunk_append(b__33222,(function (){var G__33226 = type;
var G__33226__$1 = (((G__33226 instanceof cljs.core.Keyword))?G__33226.fqn:null);
switch (G__33226__$1) {
case "group":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.terrain.pixi_group,props,inner_elements], null);

break;
case "circle":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.circle.pixi_circle,props], null);

break;
case "box":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.box.pixi_box,props], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__33226__$1)].join('')));

}
})());

var G__33235 = (i__33221 + (1));
i__33221 = G__33235;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33222),components$pixi$terrain$pixi_group_$_iter__33219(cljs.core.chunk_rest(s__33220__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33222),null);
}
} else {
var vec__33227 = cljs.core.first(s__33220__$2);
var seq__33228 = cljs.core.seq(vec__33227);
var first__33229 = cljs.core.first(seq__33228);
var seq__33228__$1 = cljs.core.next(seq__33228);
var type = first__33229;
var first__33229__$1 = cljs.core.first(seq__33228__$1);
var seq__33228__$2 = cljs.core.next(seq__33228__$1);
var props = first__33229__$1;
var inner_elements = seq__33228__$2;
return cljs.core.cons((function (){var G__33230 = type;
var G__33230__$1 = (((G__33230 instanceof cljs.core.Keyword))?G__33230.fqn:null);
switch (G__33230__$1) {
case "group":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.terrain.pixi_group,props,inner_elements], null);

break;
case "circle":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.circle.pixi_circle,props], null);

break;
case "box":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.box.pixi_box,props], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__33230__$1)].join('')));

}
})(),components$pixi$terrain$pixi_group_$_iter__33219(cljs.core.rest(s__33220__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(elements);
})()], null);
});
components.pixi.terrain.pixi_terrain = (function components$pixi$terrain$pixi_terrain(terrain){
var vec__33231 = terrain;
var seq__33232 = cljs.core.seq(vec__33231);
var first__33233 = cljs.core.first(seq__33232);
var seq__33232__$1 = cljs.core.next(seq__33232);
var _ = first__33233;
var first__33233__$1 = cljs.core.first(seq__33232__$1);
var seq__33232__$2 = cljs.core.next(seq__33232__$1);
var props = first__33233__$1;
var elements = seq__33232__$2;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.terrain.pixi_group,props,elements], null);
});

//# sourceMappingURL=components.pixi.terrain.js.map
