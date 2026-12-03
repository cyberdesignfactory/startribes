goog.provide('viewer.example_scenes');
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.example-scenes","example-text","viewer.example-scenes/example-text",1803694778),new cljs.core.Keyword(null,"line","line",212345235),20,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__33254__delegate = function (___33068__auto__){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"Hello Rob!!"], null)], null);
};
var G__33254 = function (var_args){
var ___33068__auto__ = null;
if (arguments.length > 0) {
var G__33255__i = 0, G__33255__a = new Array(arguments.length -  0);
while (G__33255__i < G__33255__a.length) {G__33255__a[G__33255__i] = arguments[G__33255__i + 0]; ++G__33255__i;}
  ___33068__auto__ = new cljs.core.IndexedSeq(G__33255__a,0,null);
} 
return G__33254__delegate.call(this,___33068__auto__);};
G__33254.cljs$lang$maxFixedArity = 0;
G__33254.cljs$lang$applyTo = (function (arglist__33256){
var ___33068__auto__ = cljs.core.seq(arglist__33256);
return G__33254__delegate(___33068__auto__);
});
G__33254.cljs$core$IFn$_invoke$arity$variadic = G__33254__delegate;
return G__33254;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"[:div [:p \"Hello Rob!!\"]]"], null)));
viewer.example_scenes.render_button = (function viewer$example_scenes$render_button(data){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.button","button.button",1464242525),new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(data)], null);
});
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.example-scenes","reusable-fn","viewer.example-scenes/reusable-fn",280205059),new cljs.core.Keyword(null,"line","line",212345235),26,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),viewer.example_scenes.render_button,new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"text","text",-1790561697),"Click the button!"], null)], null)));
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.example-scenes","name","viewer.example-scenes/name",-167225661),new cljs.core.Keyword(null,"line","line",212345235),30,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function (store,portfolio_opts){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(store))], null);
}),new cljs.core.Keyword(null,"code","code",1586293142),"[:h1 (:title @store)]",new cljs.core.Keyword(null,"params","params",710516235),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"title","title",636505583),"Hello world!"], null))], null)));
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.example-scenes","pixi-universe","viewer.example-scenes/pixi-universe",-640770304),new cljs.core.Keyword(null,"line","line",212345235),35,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__33260__delegate = function (___33068__auto__){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.universe.pixi_universe,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"universe","universe",2065646361),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"colour","colour",2137094554),(16755251),new cljs.core.Keyword(null,"strategy","strategy",-1471631918),new cljs.core.Keyword(null,"passive","passive",252884080),new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"secondary-1","secondary-1",-2132481754),new cljs.core.Keyword(null,"ry","ry",-334598563),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409),new cljs.core.Keyword(null,"yg","yg",1636711723),new cljs.core.Keyword(null,"surplus-1","surplus-1",1279743574),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"surplus-2","surplus-2",1249968751),new cljs.core.Keyword(null,"g","g",1738089905)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null),cljs.core.PersistentArrayMap.EMPTY)], null)], null);
};
var G__33260 = function (var_args){
var ___33068__auto__ = null;
if (arguments.length > 0) {
var G__33262__i = 0, G__33262__a = new Array(arguments.length -  0);
while (G__33262__i < G__33262__a.length) {G__33262__a[G__33262__i] = arguments[G__33262__i + 0]; ++G__33262__i;}
  ___33068__auto__ = new cljs.core.IndexedSeq(G__33262__a,0,null);
} 
return G__33260__delegate.call(this,___33068__auto__);};
G__33260.cljs$lang$maxFixedArity = 0;
G__33260.cljs$lang$applyTo = (function (arglist__33263){
var ___33068__auto__ = cljs.core.seq(arglist__33263);
return G__33260__delegate(___33068__auto__);
});
G__33260.cljs$core$IFn$_invoke$arity$variadic = G__33260__delegate;
return G__33260;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"[pixi-universe\n {:universe\n  (->\n   {}\n   (assoc-in\n    [:tribes :y]\n    {:colour 16755251,\n     :strategy :passive,\n     :production\n     {:primary :y,\n      :secondary-1 :ry,\n      :secondary-2 :yg,\n      :surplus-1 :r,\n      :surplus-2 :g}})\n   (assoc-in [:tribes :y :ships :y-1] {}))}]"], null)));
viewer.example_scenes.shuffle_titles = (function viewer$example_scenes$shuffle_titles(store,titles){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(store,cljs.core.assoc,new cljs.core.Keyword(null,"idx","idx",1053688473),(0));

return setInterval((function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(store,(function (state){
var idx = cljs.core.mod((new cljs.core.Keyword(null,"idx","idx",1053688473).cljs$core$IFn$_invoke$arity$1(state) + (1)),cljs.core.count(titles));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(state,new cljs.core.Keyword(null,"title","title",636505583),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(titles,idx),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"idx","idx",1053688473),idx], 0));
}));
}),(2000));
});
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.example-scenes","changing-name","viewer.example-scenes/changing-name",-1031691392),new cljs.core.Keyword(null,"line","line",212345235),62,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__33266__delegate = function (store,args){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(store))], null);
};
var G__33266 = function (store,var_args){
var args = null;
if (arguments.length > 1) {
var G__33267__i = 0, G__33267__a = new Array(arguments.length -  1);
while (G__33267__i < G__33267__a.length) {G__33267__a[G__33267__i] = arguments[G__33267__i + 1]; ++G__33267__i;}
  args = new cljs.core.IndexedSeq(G__33267__a,0,null);
} 
return G__33266__delegate.call(this,store,args);};
G__33266.cljs$lang$maxFixedArity = 1;
G__33266.cljs$lang$applyTo = (function (arglist__33268){
var store = cljs.core.first(arglist__33268);
var args = cljs.core.rest(arglist__33268);
return G__33266__delegate(store,args);
});
G__33266.cljs$core$IFn$_invoke$arity$variadic = G__33266__delegate;
return G__33266;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"[:h1 (:title @store)]",new cljs.core.Keyword(null,"params","params",710516235),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY),new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (store){
var titles = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["I am the first title","It is time for the second title"], null);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(store,cljs.core.assoc,new cljs.core.Keyword(null,"timer","timer",-1266967739),viewer.example_scenes.shuffle_titles(store,titles));
}),new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (store){
return clearInterval(new cljs.core.Keyword(null,"timer","timer",-1266967739).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(store)));
})], null)));
viewer.example_scenes.init = (function viewer$example_scenes$init(){
return portfolio.ui.start_BANG_.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"config","config",994861415),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"css-paths","css-paths",582305563),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/css/main.css"], null),new cljs.core.Keyword("viewport","defaults","viewport/defaults",2054751788),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("background","background-color","background/background-color",1902638780),"#f8fafc"], null)], null)], null)], 0));
});
goog.exportSymbol('viewer.example_scenes.init', viewer.example_scenes.init);

//# sourceMappingURL=viewer.example_scenes.js.map
