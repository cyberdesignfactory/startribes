goog.provide('portfolio.ui.components.tab_bar');
/**
 * 
 */
portfolio.ui.components.tab_bar.TabBar = (function (){var G__46228 = (function (p__46230){
var map__46232 = p__46230;
var map__46232__$1 = cljs.core.__destructure_map(map__46232);
var tabs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46232__$1,new cljs.core.Keyword(null,"tabs","tabs",-779855354));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),(function (){var iter__5480__auto__ = (function portfolio$ui$components$tab_bar$iter__46233(s__46234){
return (new cljs.core.LazySeq(null,(function (){
var s__46234__$1 = s__46234;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__46234__$1);
if(temp__5823__auto__){
var s__46234__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__46234__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__46234__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__46236 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__46235 = (0);
while(true){
if((i__46235 < size__5479__auto__)){
var map__46243 = cljs.core._nth(c__5478__auto__,i__46235);
var map__46243__$1 = cljs.core.__destructure_map(map__46243);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46243__$1,new cljs.core.Keyword(null,"title","title",636505583));
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46243__$1,new cljs.core.Keyword(null,"url","url",276297046));
var selected_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46243__$1,new cljs.core.Keyword(null,"selected?","selected?",-742502788));
cljs.core.chunk_append(b__46236,(cljs.core.truth_(selected_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"padding","padding",1660304693),"10px 20px",new cljs.core.Keyword(null,"display","display",242065432),"inline-block",new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"2px solid var(--highlight-color)",new cljs.core.Keyword(null,"color","color",1011675173),"var(--highlight-color)"], null)], null),title], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"padding","padding",1660304693),"10px 20px",new cljs.core.Keyword(null,"color","color",1011675173),"#fff"], null),new cljs.core.Keyword(null,"href","href",-793805698),url], null),title], null)));

var G__46281 = (i__46235 + (1));
i__46235 = G__46281;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__46236),portfolio$ui$components$tab_bar$iter__46233(cljs.core.chunk_rest(s__46234__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__46236),null);
}
} else {
var map__46268 = cljs.core.first(s__46234__$2);
var map__46268__$1 = cljs.core.__destructure_map(map__46268);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46268__$1,new cljs.core.Keyword(null,"title","title",636505583));
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46268__$1,new cljs.core.Keyword(null,"url","url",276297046));
var selected_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46268__$1,new cljs.core.Keyword(null,"selected?","selected?",-742502788));
return cljs.core.cons((cljs.core.truth_(selected_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"padding","padding",1660304693),"10px 20px",new cljs.core.Keyword(null,"display","display",242065432),"inline-block",new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"2px solid var(--highlight-color)",new cljs.core.Keyword(null,"color","color",1011675173),"var(--highlight-color)"], null)], null),title], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"padding","padding",1660304693),"10px 20px",new cljs.core.Keyword(null,"color","color",1011675173),"#fff"], null),new cljs.core.Keyword(null,"href","href",-793805698),url], null),title], null)),portfolio$ui$components$tab_bar$iter__46233(cljs.core.rest(s__46234__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(tabs);
})()], null)], null);
});
var G__46229 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.tab-bar/TabBar"], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46228,G__46229) : dumdom.core.component.call(null, G__46228,G__46229));
})();

//# sourceMappingURL=portfolio.ui.components.tab_bar.js.map
