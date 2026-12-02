goog.provide('portfolio.homeless');
portfolio.homeless.debounce = (function portfolio$homeless$debounce(f,ms){
var timer = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
return (function() { 
var G__42181__delegate = function (args){
var G__42172_42182 = cljs.core.deref(timer);
if((G__42172_42182 == null)){
} else {
clearTimeout(G__42172_42182);
}

return cljs.core.reset_BANG_(timer,setTimeout((function (){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,args);
}),ms));
};
var G__42181 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__42183__i = 0, G__42183__a = new Array(arguments.length -  0);
while (G__42183__i < G__42183__a.length) {G__42183__a[G__42183__i] = arguments[G__42183__i + 0]; ++G__42183__i;}
  args = new cljs.core.IndexedSeq(G__42183__a,0,null);
} 
return G__42181__delegate.call(this,args);};
G__42181.cljs$lang$maxFixedArity = 0;
G__42181.cljs$lang$applyTo = (function (arglist__42184){
var args = cljs.core.seq(arglist__42184);
return G__42181__delegate(args);
});
G__42181.cljs$core$IFn$_invoke$arity$variadic = G__42181__delegate;
return G__42181;
})()
;
});
portfolio.homeless.get_words = (function portfolio$homeless$get_words(s){
if(cljs.core.truth_(cljs.core.not_empty(s))){
return clojure.string.split.cljs$core$IFn$_invoke$arity$2(s,/[\- ]+/);
} else {
return null;
}
});
portfolio.homeless.__GT_title = (function portfolio$homeless$__GT_title(s){
return clojure.string.capitalize(clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",portfolio.homeless.get_words(s)));
});
portfolio.homeless.title_case = (function portfolio$homeless$title_case(s){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.capitalize,portfolio.homeless.get_words(s)));
});

//# sourceMappingURL=portfolio.homeless.js.map
