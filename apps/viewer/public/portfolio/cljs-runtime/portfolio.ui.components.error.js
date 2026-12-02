goog.provide('portfolio.ui.components.error');
/**
 * 
 */
portfolio.ui.components.error.Error = (function (){var G__45570 = (function (p__45572){
var map__45573 = p__45572;
var map__45573__$1 = cljs.core.__destructure_map(map__45573);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45573__$1,new cljs.core.Keyword(null,"title","title",636505583));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45573__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45573__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var stack = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45573__$1,new cljs.core.Keyword(null,"stack","stack",-793405930));
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),"100%",new cljs.core.Keyword(null,"height","height",1025178622),"100%",new cljs.core.Keyword(null,"padding","padding",1660304693),(20)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1.h1.error","h1.h1.error",-1200773667),title], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.mod","div.mod",1944996142),(function (){var G__45574 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"markdown","markdown",1227225089),message], null);
return (portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1(G__45574) : portfolio.ui.components.markdown.Markdown.call(null, G__45574));
})()], null),(function (){var iter__5480__auto__ = (function portfolio$ui$components$error$iter__45575(s__45576){
return (new cljs.core.LazySeq(null,(function (){
var s__45576__$1 = s__45576;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__45576__$1);
if(temp__5823__auto__){
var s__45576__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__45576__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__45576__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__45578 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__45577 = (0);
while(true){
if((i__45577 < size__5479__auto__)){
var map__45583 = cljs.core._nth(c__5478__auto__,i__45577);
var map__45583__$1 = cljs.core.__destructure_map(map__45583);
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45583__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var data__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45583__$1,new cljs.core.Keyword(null,"data","data",-232669377));
cljs.core.chunk_append(b__45578,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.vs-s.mod","div.vs-s.mod",-2084413467),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2.h3.mod","h2.h3.mod",-1804883470),label], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.mod","p.mod",441848325),(function (){var G__45588 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"code","code",1586293142),data__$1], null);
return (portfolio.ui.components.code.Code.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.code.Code.cljs$core$IFn$_invoke$arity$1(G__45588) : portfolio.ui.components.code.Code.call(null, G__45588));
})()], null)], null));

var G__45627 = (i__45577 + (1));
i__45577 = G__45627;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__45578),portfolio$ui$components$error$iter__45575(cljs.core.chunk_rest(s__45576__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__45578),null);
}
} else {
var map__45599 = cljs.core.first(s__45576__$2);
var map__45599__$1 = cljs.core.__destructure_map(map__45599);
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45599__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var data__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45599__$1,new cljs.core.Keyword(null,"data","data",-232669377));
return cljs.core.cons(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.vs-s.mod","div.vs-s.mod",-2084413467),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2.h3.mod","h2.h3.mod",-1804883470),label], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.mod","p.mod",441848325),(function (){var G__45610 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"code","code",1586293142),data__$1], null);
return (portfolio.ui.components.code.Code.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.code.Code.cljs$core$IFn$_invoke$arity$1(G__45610) : portfolio.ui.components.code.Code.call(null, G__45610));
})()], null)], null),portfolio$ui$components$error$iter__45575(cljs.core.rest(s__45576__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,data));
})(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),stack], null)], null)], null);
});
var G__45571 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.error/Error"], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__45570,G__45571) : dumdom.core.component.call(null, G__45570,G__45571));
})();

//# sourceMappingURL=portfolio.ui.components.error.js.map
