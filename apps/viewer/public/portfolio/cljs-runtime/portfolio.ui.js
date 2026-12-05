goog.provide('portfolio.ui');
if((typeof portfolio !== 'undefined') && (typeof portfolio.ui !== 'undefined') && (typeof portfolio.ui.app !== 'undefined')){
} else {
portfolio.ui.app = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
portfolio.ui.get_collections = (function portfolio$ui$get_collections(scenes,collections){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.juxt.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092),cljs.core.identity),portfolio.ui.collection.get_default_organization(cljs.core.vals(scenes),cljs.core.vals(collections))));
});
portfolio.ui.portfolio_docs_QMARK_ = (function portfolio$ui$portfolio_docs_QMARK_(user_v){
if((user_v == null)){
return cljs.core.boolean$((function (){var or__5002__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("localhost",location.hostname);
if(or__5002__auto__){
return or__5002__auto__;
} else {
return cljs.core.re_find(/\d+\.\d+\.\d+\.\d+/,location.href);
}
})());
} else {
return user_v;
}
});
portfolio.ui.create_app = (function portfolio$ui$create_app(config,canvas_tools,extra_canvas_tools){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(config,new cljs.core.Keyword(null,"portfolio-docs?","portfolio-docs?",908612814),portfolio.ui.portfolio_docs_QMARK_),new cljs.core.Keyword(null,"scenes","scenes",-425219404),cljs.core.deref(portfolio.data.scenes)),new cljs.core.Keyword(null,"collections","collections",-2114643505),portfolio.ui.get_collections(cljs.core.deref(portfolio.data.scenes),cljs.core.deref(portfolio.data.collections))),new cljs.core.Keyword(null,"views","views",1450155487),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [portfolio.ui.canvas.create_canvas(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("canvas","layout","canvas/layout",-737151185),new cljs.core.Keyword("canvas","layout","canvas/layout",-737151185).cljs$core$IFn$_invoke$arity$1(config),new cljs.core.Keyword(null,"tools","tools",-1241731990),cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = canvas_tools;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, [portfolio.ui.canvas.background.create_background_tool(config),portfolio.ui.canvas.viewport.create_viewport_tool(config),portfolio.ui.canvas.grid.create_grid_tool(config),portfolio.ui.canvas.zoom.create_zoom_tool(config),portfolio.ui.canvas.split.create_split_tool(config),portfolio.ui.canvas.docs.create_docs_tool(config),portfolio.ui.canvas.code.create_code_tool(config),portfolio.ui.canvas.compare.create_compare_tool(config),portfolio.ui.canvas.split.create_close_tool(config)], null);
}
})(),extra_canvas_tools)], null))], null));
});
portfolio.ui.eventually_execute = portfolio.homeless.debounce(portfolio.ui.actions.execute_action_BANG_,(250));
portfolio.ui.index_content = (function portfolio$ui$index_content(var_args){
var args__5732__auto__ = [];
var len__5726__auto___47581 = arguments.length;
var i__5727__auto___47582 = (0);
while(true){
if((i__5727__auto___47582 < len__5726__auto___47581)){
args__5732__auto__.push((arguments[i__5727__auto___47582]));

var G__47583 = (i__5727__auto___47582 + (1));
i__5727__auto___47582 = G__47583;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return portfolio.ui.index_content.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(portfolio.ui.index_content.cljs$core$IFn$_invoke$arity$variadic = (function (app,p__47492){
var vec__47493 = p__47492;
var map__47496 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47493,(0),null);
var map__47496__$1 = cljs.core.__destructure_map(map__47496);
var ids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47496__$1,new cljs.core.Keyword(null,"ids","ids",-998535796));
var map__47497 = cljs.core.deref(app);
var map__47497__$1 = cljs.core.__destructure_map(map__47497);
var index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47497__$1,new cljs.core.Keyword(null,"index","index",-1531685915));
var scenes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47497__$1,new cljs.core.Keyword(null,"scenes","scenes",-425219404));
var collections = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47497__$1,new cljs.core.Keyword(null,"collections","collections",-2114643505));
var log_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47497__$1,new cljs.core.Keyword(null,"log?","log?",-366002723));
if(cljs.core.truth_(index)){
return requestAnimationFrame((function (_){
var seq__47498 = cljs.core.seq((function (){var G__47536 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.vals(scenes),cljs.core.vals(collections));
if(cljs.core.truth_(ids)){
return cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.set(ids),new cljs.core.Keyword(null,"id","id",-1388402092)),G__47536);
} else {
return G__47536;
}
})());
var chunk__47499 = null;
var count__47500 = (0);
var i__47501 = (0);
while(true){
if((i__47501 < count__47500)){
var doc = chunk__47499.cljs$core$IIndexed$_nth$arity$2(null, i__47501);
if(cljs.core.truth_(log_QMARK_)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Index",new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(doc)], 0));
} else {
}

portfolio.ui.search.protocols.index(index,doc);


var G__47585 = seq__47498;
var G__47586 = chunk__47499;
var G__47587 = count__47500;
var G__47588 = (i__47501 + (1));
seq__47498 = G__47585;
chunk__47499 = G__47586;
count__47500 = G__47587;
i__47501 = G__47588;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__47498);
if(temp__5823__auto__){
var seq__47498__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47498__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__47498__$1);
var G__47592 = cljs.core.chunk_rest(seq__47498__$1);
var G__47593 = c__5525__auto__;
var G__47594 = cljs.core.count(c__5525__auto__);
var G__47595 = (0);
seq__47498 = G__47592;
chunk__47499 = G__47593;
count__47500 = G__47594;
i__47501 = G__47595;
continue;
} else {
var doc = cljs.core.first(seq__47498__$1);
if(cljs.core.truth_(log_QMARK_)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Index",new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(doc)], 0));
} else {
}

portfolio.ui.search.protocols.index(index,doc);


var G__47596 = cljs.core.next(seq__47498__$1);
var G__47597 = null;
var G__47598 = (0);
var G__47599 = (0);
seq__47498 = G__47596;
chunk__47499 = G__47597;
count__47500 = G__47598;
i__47501 = G__47599;
continue;
}
} else {
return null;
}
}
break;
}
}));
} else {
return null;
}
}));

(portfolio.ui.index_content.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(portfolio.ui.index_content.cljs$lang$applyTo = (function (seq47483){
var G__47484 = cljs.core.first(seq47483);
var seq47483__$1 = cljs.core.next(seq47483);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__47484,seq47483__$1);
}));

portfolio.ui.render_scene = (function portfolio$ui$render_scene(x){
var temp__5823__auto__ = portfolio.data.get_tapped_scene(x);
if(cljs.core.truth_(temp__5823__auto__)){
var scene = temp__5823__auto__;
portfolio.data.register_repl_scene_BANG_(scene);

return portfolio.ui.actions.execute_action_BANG_(portfolio.ui.app,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"go-to-location","go-to-location",-1047138405),portfolio.ui.routes.get_scene_location(portfolio.ui.routes.get_current_location(),scene)], null));
} else {
return null;
}
});
portfolio.ui.start_BANG_ = (function portfolio$ui$start_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___47603 = arguments.length;
var i__5727__auto___47604 = (0);
while(true){
if((i__5727__auto___47604 < len__5726__auto___47603)){
args__5732__auto__.push((arguments[i__5727__auto___47604]));

var G__47605 = (i__5727__auto___47604 + (1));
i__5727__auto___47604 = G__47605;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return portfolio.ui.start_BANG_.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(portfolio.ui.start_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__47569){
var vec__47570 = p__47569;
var map__47573 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47570,(0),null);
var map__47573__$1 = cljs.core.__destructure_map(map__47573);
var opt = map__47573__$1;
var on_render = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47573__$1,new cljs.core.Keyword(null,"on-render","on-render",2096729391));
var config = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47573__$1,new cljs.core.Keyword(null,"config","config",994861415));
var canvas_tools = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47573__$1,new cljs.core.Keyword(null,"canvas-tools","canvas-tools",-1946158067));
var extra_canvas_tools = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47573__$1,new cljs.core.Keyword(null,"extra-canvas-tools","extra-canvas-tools",1666309267));
var index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47573__$1,new cljs.core.Keyword(null,"index","index",-1531685915));
var get_indexable_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47573__$1,new cljs.core.Keyword(null,"get-indexable-data","get-indexable-data",-1702722423));
var __GT_diffable_47606 = cljs.core.partial.cljs$core$IFn$_invoke$arity$2(portfolio.ui.search.get_diffables,(function (){var or__5002__auto__ = get_indexable_data;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return portfolio.ui.search.get_indexable_data;
}
})());
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(portfolio.ui.app,cljs.core.merge,portfolio.ui.create_app(config,canvas_tools,extra_canvas_tools),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"index","index",-1531685915),index], null));

if(cljs.core.truth_(portfolio.ui.client.started_QMARK_(portfolio.ui.app))){
} else {
cljs.core.add_watch(portfolio.data.scenes,new cljs.core.Keyword("portfolio.ui","app","portfolio.ui/app",355044435),(function (_,___$1,old_scenes,scenes){
var collections_47607 = portfolio.ui.get_collections(scenes,new cljs.core.Keyword(null,"collections","collections",-2114643505).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(portfolio.ui.app)));
var old_collections_47608 = portfolio.ui.get_collections(old_scenes,new cljs.core.Keyword(null,"collections","collections",-2114643505).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(portfolio.ui.app)));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(portfolio.ui.app,(function (state){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"scenes","scenes",-425219404),scenes),new cljs.core.Keyword(null,"collections","collections",-2114643505),collections_47607);
}));

if(cljs.core.truth_(new cljs.core.Keyword(null,"reindex?","reindex?",683464852).cljs$core$IFn$_invoke$arity$2(opt,true))){
portfolio.ui.index_content.cljs$core$IFn$_invoke$arity$variadic(portfolio.ui.app,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ids","ids",-998535796),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(portfolio.ui.search.get_diff_keys(__GT_diffable_47606(scenes),__GT_diffable_47606(old_scenes)),portfolio.ui.search.get_diff_keys(__GT_diffable_47606(collections_47607),__GT_diffable_47606(old_collections_47608)))], null)], 0));
} else {
}

return portfolio.ui.eventually_execute(portfolio.ui.app,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"go-to-current-location","go-to-current-location",1620881583)], null));
}));

cljs.core.add_watch(portfolio.data.collections,new cljs.core.Keyword("portfolio.ui","app","portfolio.ui/app",355044435),(function (_,___$1,___$2,collections){
var old_collections = new cljs.core.Keyword(null,"collections","collections",-2114643505).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(portfolio.ui.app));
var collections__$1 = portfolio.ui.get_collections(new cljs.core.Keyword(null,"scenes","scenes",-425219404).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(portfolio.ui.app)),collections);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(portfolio.ui.app,cljs.core.assoc,new cljs.core.Keyword(null,"collections","collections",-2114643505),collections__$1);

if(cljs.core.truth_(new cljs.core.Keyword(null,"reindex?","reindex?",683464852).cljs$core$IFn$_invoke$arity$2(opt,true))){
return portfolio.ui.index_content.cljs$core$IFn$_invoke$arity$variadic(portfolio.ui.app,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ids","ids",-998535796),portfolio.ui.search.get_diff_keys(__GT_diffable_47606(collections__$1),__GT_diffable_47606(old_collections))], null)], 0));
} else {
return null;
}
}));

cljs.core.add_tap(portfolio.ui.render_scene);

window.addEventListener("message",(function (e){
if(cljs.core.truth_(e.data.action)){
var temp__5823__auto__ = portfolio.ui.actions.get_action(e.data);
if(cljs.core.truth_(temp__5823__auto__)){
var action = temp__5823__auto__;
return portfolio.ui.actions.execute_action_BANG_(portfolio.ui.app,action);
} else {
return null;
}
} else {
return null;
}
}));
}

if(cljs.core.truth_(portfolio.ui.client.started_QMARK_(portfolio.ui.app))){
} else {
portfolio.ui.index_content(portfolio.ui.app);
}

return portfolio.ui.client.start_app.cljs$core$IFn$_invoke$arity$variadic(portfolio.ui.app,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-render","on-render",2096729391),on_render], null)], 0));
}));

(portfolio.ui.start_BANG_.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(portfolio.ui.start_BANG_.cljs$lang$applyTo = (function (seq47568){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq47568));
}));


//# sourceMappingURL=portfolio.ui.js.map
