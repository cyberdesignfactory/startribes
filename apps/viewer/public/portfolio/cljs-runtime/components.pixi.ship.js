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
var seq__33154 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1((5)));
var chunk__33155 = null;
var count__33156 = (0);
var i__33157 = (0);
while(true){
if((i__33157 < count__33156)){
var n = chunk__33155.cljs$core$IIndexed$_nth$arity$2(null, i__33157);
var rt_33162 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ship_rts,n);
var amount_33163 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),rt_33162], null));
var height_33164 = (10);
var width_33165 = ((2) * amount_33163);
var x_pos_33166 = (-16);
var y_pos_33167 = ((n * height_33164) - (((5) * height_33164) / (2)));
g.beginFill(components.pixi.helpers.resource_color(rt_33162));

g.drawRoundedRect(x_pos_33166,y_pos_33167,width_33165,height_33164,(8));

g.endFill();


var G__33168 = seq__33154;
var G__33169 = chunk__33155;
var G__33170 = count__33156;
var G__33171 = (i__33157 + (1));
seq__33154 = G__33168;
chunk__33155 = G__33169;
count__33156 = G__33170;
i__33157 = G__33171;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33154);
if(temp__5823__auto__){
var seq__33154__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33154__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33154__$1);
var G__33172 = cljs.core.chunk_rest(seq__33154__$1);
var G__33173 = c__5525__auto__;
var G__33174 = cljs.core.count(c__5525__auto__);
var G__33175 = (0);
seq__33154 = G__33172;
chunk__33155 = G__33173;
count__33156 = G__33174;
i__33157 = G__33175;
continue;
} else {
var n = cljs.core.first(seq__33154__$1);
var rt_33176 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ship_rts,n);
var amount_33177 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),rt_33176], null));
var height_33178 = (10);
var width_33179 = ((2) * amount_33177);
var x_pos_33180 = (-16);
var y_pos_33181 = ((n * height_33178) - (((5) * height_33178) / (2)));
g.beginFill(components.pixi.helpers.resource_color(rt_33176));

g.drawRoundedRect(x_pos_33180,y_pos_33181,width_33179,height_33178,(8));

g.endFill();


var G__33182 = cljs.core.next(seq__33154__$1);
var G__33183 = null;
var G__33184 = (0);
var G__33185 = (0);
seq__33154 = G__33182;
chunk__33155 = G__33183;
count__33156 = G__33184;
i__33157 = G__33185;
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
