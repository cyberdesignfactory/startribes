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
var seq__33158 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1((5)));
var chunk__33159 = null;
var count__33160 = (0);
var i__33161 = (0);
while(true){
if((i__33161 < count__33160)){
var n = chunk__33159.cljs$core$IIndexed$_nth$arity$2(null, i__33161);
var rt_33186 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(base_rts,n);
var amount_33187 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),rt_33186], null));
var width_33188 = (16);
var height_33189 = (3.6 * amount_33187);
var x_pos_33190 = ((n * width_33188) - (((5) * width_33188) / (2)));
var y_pos_33191 = ((36) - height_33189);
g.beginFill(components.pixi.helpers.resource_color(rt_33186));

g.drawRoundedRect(x_pos_33190,y_pos_33191,width_33188,height_33189,(8));

g.endFill();


var G__33192 = seq__33158;
var G__33193 = chunk__33159;
var G__33194 = count__33160;
var G__33195 = (i__33161 + (1));
seq__33158 = G__33192;
chunk__33159 = G__33193;
count__33160 = G__33194;
i__33161 = G__33195;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33158);
if(temp__5823__auto__){
var seq__33158__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33158__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33158__$1);
var G__33196 = cljs.core.chunk_rest(seq__33158__$1);
var G__33197 = c__5525__auto__;
var G__33198 = cljs.core.count(c__5525__auto__);
var G__33199 = (0);
seq__33158 = G__33196;
chunk__33159 = G__33197;
count__33160 = G__33198;
i__33161 = G__33199;
continue;
} else {
var n = cljs.core.first(seq__33158__$1);
var rt_33200 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(base_rts,n);
var amount_33201 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),rt_33200], null));
var width_33202 = (16);
var height_33203 = (3.6 * amount_33201);
var x_pos_33204 = ((n * width_33202) - (((5) * width_33202) / (2)));
var y_pos_33205 = ((36) - height_33203);
g.beginFill(components.pixi.helpers.resource_color(rt_33200));

g.drawRoundedRect(x_pos_33204,y_pos_33205,width_33202,height_33203,(8));

g.endFill();


var G__33206 = cljs.core.next(seq__33158__$1);
var G__33207 = null;
var G__33208 = (0);
var G__33209 = (0);
seq__33158 = G__33206;
chunk__33159 = G__33207;
count__33160 = G__33208;
i__33161 = G__33209;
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
