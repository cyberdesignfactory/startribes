goog.provide('components.pixi.ship');
var module$node_modules$$pixi$events$lib$index=shadow.js.require("module$node_modules$$pixi$events$lib$index", {});
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.ship.pixi_ship = (function components$pixi$ship$pixi_ship(ship,on_select){
var ship_color = new cljs.core.Keyword(null,"colour","colour",2137094554).cljs$core$IFn$_invoke$arity$1(ship);
var ship_x = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null));
var ship_y = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null));
var draw = (function (g){
g.clear();

g.beginFill(ship_color);

g.drawCircle((0),(0),(30));

g.drawRoundedRect((-60),(-22),(36),(12),(2));

g.drawRoundedRect((-60),(10),(36),(12),(2));

g.endFill();

var ship_rts = new cljs.core.Keyword(null,"grades","grades",256841857).cljs$core$IFn$_invoke$arity$1(ship);
var seq__47378 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1((5)));
var chunk__47379 = null;
var count__47380 = (0);
var i__47381 = (0);
while(true){
if((i__47381 < count__47380)){
var n = chunk__47379.cljs$core$IIndexed$_nth$arity$2(null, i__47381);
var rt_47414 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ship_rts,n);
var amount_47415 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),rt_47414], null));
var height_47416 = (10);
var width_47417 = ((2) * amount_47415);
var x_pos_47418 = (-16);
var y_pos_47419 = ((n * height_47416) - (((5) * height_47416) / (2)));
g.beginFill(components.pixi.helpers.resource_color(rt_47414));

g.drawRoundedRect(x_pos_47418,y_pos_47419,width_47417,height_47416,(8));

g.endFill();


var G__47420 = seq__47378;
var G__47421 = chunk__47379;
var G__47422 = count__47380;
var G__47423 = (i__47381 + (1));
seq__47378 = G__47420;
chunk__47379 = G__47421;
count__47380 = G__47422;
i__47381 = G__47423;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__47378);
if(temp__5823__auto__){
var seq__47378__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47378__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__47378__$1);
var G__47424 = cljs.core.chunk_rest(seq__47378__$1);
var G__47425 = c__5525__auto__;
var G__47426 = cljs.core.count(c__5525__auto__);
var G__47427 = (0);
seq__47378 = G__47424;
chunk__47379 = G__47425;
count__47380 = G__47426;
i__47381 = G__47427;
continue;
} else {
var n = cljs.core.first(seq__47378__$1);
var rt_47428 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ship_rts,n);
var amount_47429 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),rt_47428], null));
var height_47430 = (10);
var width_47431 = ((2) * amount_47429);
var x_pos_47432 = (-16);
var y_pos_47433 = ((n * height_47430) - (((5) * height_47430) / (2)));
g.beginFill(components.pixi.helpers.resource_color(rt_47428));

g.drawRoundedRect(x_pos_47432,y_pos_47433,width_47431,height_47430,(8));

g.endFill();


var G__47434 = cljs.core.next(seq__47378__$1);
var G__47435 = null;
var G__47436 = (0);
var G__47437 = (0);
seq__47378 = G__47434;
chunk__47379 = G__47435;
count__47380 = G__47436;
i__47381 = G__47437;
continue;
}
} else {
return null;
}
}
break;
}
});
var draw_thrusters = (function (g){
g.clear();

g.lineStyle((2),(16724787));

g.drawRect((-62),(8),(24),(16));

g.beginFill((11154227));

g.drawRect((-62),(8),(new cljs.core.Keyword(null,"thrust","thrust",651754168).cljs$core$IFn$_invoke$arity$1(ship) * (24)),(16));

g.endFill();

g.lineStyle((2),(16724787));

g.drawRect((-62),(-24),(24),(16));

g.beginFill((11154227));

g.drawRect((-62),(-24),(new cljs.core.Keyword(null,"thrust","thrust",651754168).cljs$core$IFn$_invoke$arity$1(ship) * (24)),(16));

return g.endFill();
});
var draw_energy = (function (g){
g.clear();

if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
g.lineStyle((2),(2377764));

g.drawRect((-32),(72),(64),(8));

g.beginFill((4491332));

g.drawRect((-32),(72),(new cljs.core.Keyword(null,"energy","energy",129856526).cljs$core$IFn$_invoke$arity$1(ship) * (64)),(8));

return g.endFill();
} else {
return null;
}
});
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),ship_x,new cljs.core.Keyword(null,"y","y",-1757859776),ship_y,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),(- (Math.PI / (2)))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rot","rot",757545242)], null)) * (2)) * Math.PI),new cljs.core.Keyword(null,"pointerdown","pointerdown",1877730458),(function (){
return (on_select.cljs$core$IFn$_invoke$arity$0 ? on_select.cljs$core$IFn$_invoke$arity$0() : on_select.call(null, ));
}),new cljs.core.Keyword(null,"interactive","interactive",-2024078362),true], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw_energy,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),((Math.PI / (2)) + ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rot","rot",757545242)], null)) * (2)) * Math.PI)),new cljs.core.Keyword(null,"alpha","alpha",-1574982441),0.6], null)], null)], null);
});

//# sourceMappingURL=components.pixi.ship.js.map
