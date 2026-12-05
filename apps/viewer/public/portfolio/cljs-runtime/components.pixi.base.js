goog.provide('components.pixi.base');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.base.pixi_base = (function components$pixi$base$pixi_base(base,on_select){
var tribe_id = new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(base);
var base_color = new cljs.core.Keyword(null,"colour","colour",2137094554).cljs$core$IFn$_invoke$arity$1(base);
var base_x = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null));
var base_y = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null));
var draw = (function (g){
g.clear();

g.beginFill(base_color);

g.drawCircle((0),(0),(60));

g.endFill();

var base_rts = new cljs.core.Keyword(null,"grades","grades",256841857).cljs$core$IFn$_invoke$arity$1(base);
var seq__47371 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1((5)));
var chunk__47372 = null;
var count__47373 = (0);
var i__47374 = (0);
while(true){
if((i__47374 < count__47373)){
var n = chunk__47372.cljs$core$IIndexed$_nth$arity$2(null, i__47374);
var rt_47382 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(base_rts,n);
var amount_47383 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),rt_47382], null));
var width_47384 = (16);
var height_47385 = (3.6 * amount_47383);
var x_pos_47386 = ((n * width_47384) - (((5) * width_47384) / (2)));
var y_pos_47387 = ((36) - height_47385);
g.beginFill(components.pixi.helpers.resource_color(rt_47382));

g.drawRoundedRect(x_pos_47386,y_pos_47387,width_47384,height_47385,(8));

g.endFill();


var G__47388 = seq__47371;
var G__47389 = chunk__47372;
var G__47390 = count__47373;
var G__47391 = (i__47374 + (1));
seq__47371 = G__47388;
chunk__47372 = G__47389;
count__47373 = G__47390;
i__47374 = G__47391;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__47371);
if(temp__5823__auto__){
var seq__47371__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47371__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__47371__$1);
var G__47392 = cljs.core.chunk_rest(seq__47371__$1);
var G__47393 = c__5525__auto__;
var G__47394 = cljs.core.count(c__5525__auto__);
var G__47395 = (0);
seq__47371 = G__47392;
chunk__47372 = G__47393;
count__47373 = G__47394;
i__47374 = G__47395;
continue;
} else {
var n = cljs.core.first(seq__47371__$1);
var rt_47396 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(base_rts,n);
var amount_47397 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),rt_47396], null));
var width_47398 = (16);
var height_47399 = (3.6 * amount_47397);
var x_pos_47400 = ((n * width_47398) - (((5) * width_47398) / (2)));
var y_pos_47401 = ((36) - height_47399);
g.beginFill(components.pixi.helpers.resource_color(rt_47396));

g.drawRoundedRect(x_pos_47400,y_pos_47401,width_47398,height_47399,(8));

g.endFill();


var G__47402 = cljs.core.next(seq__47371__$1);
var G__47403 = null;
var G__47404 = (0);
var G__47405 = (0);
seq__47371 = G__47402;
chunk__47372 = G__47403;
count__47373 = G__47404;
i__47374 = G__47405;
continue;
}
} else {
return null;
}
}
break;
}
});
var draw_energy = (function (g){
g.clear();

if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
g.lineStyle((2),(2377764));

g.drawRect((-32),(72),(64),(8));

g.beginFill((4491332));

g.drawRect((-32),(72),(new cljs.core.Keyword(null,"energy","energy",129856526).cljs$core$IFn$_invoke$arity$1(base) * (64)),(8));

return g.endFill();
} else {
return null;
}
});
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),base_x,new cljs.core.Keyword(null,"y","y",-1757859776),base_y], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw,new cljs.core.Keyword(null,"pointerdown","pointerdown",1877730458),(function (){
return (on_select.cljs$core$IFn$_invoke$arity$0 ? on_select.cljs$core$IFn$_invoke$arity$0() : on_select.call(null, ));
}),new cljs.core.Keyword(null,"interactive","interactive",-2024078362),true], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw_energy,new cljs.core.Keyword(null,"alpha","alpha",-1574982441),0.6], null)], null)], null);
});

//# sourceMappingURL=components.pixi.base.js.map
