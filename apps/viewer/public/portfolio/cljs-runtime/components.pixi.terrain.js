goog.provide('components.pixi.terrain');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.terrain.pixi_group = (function components$pixi$terrain$pixi_group(group_props,elements){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),0.0),new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),0.0)], null),(function (){var iter__5480__auto__ = (function components$pixi$terrain$pixi_group_$_iter__47472(s__47473){
return (new cljs.core.LazySeq(null,(function (){
var s__47473__$1 = s__47473;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__47473__$1);
if(temp__5823__auto__){
var s__47473__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__47473__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__47473__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__47475 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__47474 = (0);
while(true){
if((i__47474 < size__5479__auto__)){
var vec__47476 = cljs.core._nth(c__5478__auto__,i__47474);
var seq__47477 = cljs.core.seq(vec__47476);
var first__47478 = cljs.core.first(seq__47477);
var seq__47477__$1 = cljs.core.next(seq__47477);
var type = first__47478;
var first__47478__$1 = cljs.core.first(seq__47477__$1);
var seq__47477__$2 = cljs.core.next(seq__47477__$1);
var props = first__47478__$1;
var inner_elements = seq__47477__$2;
cljs.core.chunk_append(b__47475,(function (){var G__47479 = type;
var G__47479__$1 = (((G__47479 instanceof cljs.core.Keyword))?G__47479.fqn:null);
switch (G__47479__$1) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__47479__$1)].join('')));

}
})());

var G__47490 = (i__47474 + (1));
i__47474 = G__47490;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__47475),components$pixi$terrain$pixi_group_$_iter__47472(cljs.core.chunk_rest(s__47473__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__47475),null);
}
} else {
var vec__47480 = cljs.core.first(s__47473__$2);
var seq__47481 = cljs.core.seq(vec__47480);
var first__47482 = cljs.core.first(seq__47481);
var seq__47481__$1 = cljs.core.next(seq__47481);
var type = first__47482;
var first__47482__$1 = cljs.core.first(seq__47481__$1);
var seq__47481__$2 = cljs.core.next(seq__47481__$1);
var props = first__47482__$1;
var inner_elements = seq__47481__$2;
return cljs.core.cons((function (){var G__47485 = type;
var G__47485__$1 = (((G__47485 instanceof cljs.core.Keyword))?G__47485.fqn:null);
switch (G__47485__$1) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__47485__$1)].join('')));

}
})(),components$pixi$terrain$pixi_group_$_iter__47472(cljs.core.rest(s__47473__$2)));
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
var vec__47486 = terrain;
var seq__47487 = cljs.core.seq(vec__47486);
var first__47488 = cljs.core.first(seq__47487);
var seq__47487__$1 = cljs.core.next(seq__47487);
var _ = first__47488;
var first__47488__$1 = cljs.core.first(seq__47487__$1);
var seq__47487__$2 = cljs.core.next(seq__47487__$1);
var props = first__47488__$1;
var elements = seq__47487__$2;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.terrain.pixi_group,props,elements], null);
});

//# sourceMappingURL=components.pixi.terrain.js.map
