goog.provide('portfolio.homeless');
portfolio.homeless.debounce = (function portfolio$homeless$debounce(f,ms){
var timer = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
return (function() { 
var G__41901__delegate = function (args){
var G__41885_41902 = cljs.core.deref(timer);
if((G__41885_41902 == null)){
} else {
clearTimeout(G__41885_41902);
}

return cljs.core.reset_BANG_(timer,setTimeout((function (){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,args);
}),ms));
};
var G__41901 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__41903__i = 0, G__41903__a = new Array(arguments.length -  0);
while (G__41903__i < G__41903__a.length) {G__41903__a[G__41903__i] = arguments[G__41903__i + 0]; ++G__41903__i;}
  args = new cljs.core.IndexedSeq(G__41903__a,0,null);
} 
return G__41901__delegate.call(this,args);};
G__41901.cljs$lang$maxFixedArity = 0;
G__41901.cljs$lang$applyTo = (function (arglist__41905){
var args = cljs.core.seq(arglist__41905);
return G__41901__delegate(args);
});
G__41901.cljs$core$IFn$_invoke$arity$variadic = G__41901__delegate;
return G__41901;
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
