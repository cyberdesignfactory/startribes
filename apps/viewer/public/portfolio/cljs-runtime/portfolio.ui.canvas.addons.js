goog.provide('portfolio.ui.canvas.addons');
portfolio.ui.canvas.addons.get_tool_id = (function portfolio$ui$canvas$addons$get_tool_id(tool){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"group-id","group-id",-1316082778).cljs$core$IFn$_invoke$arity$1(tool);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool);
}
})()),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"persist-key","persist-key",892698184).cljs$core$IFn$_invoke$arity$1(tool))].join('');
});
portfolio.ui.canvas.addons.get_persisted_value = (function portfolio$ui$canvas$addons$get_persisted_value(tool){
try{var G__45322 = portfolio.ui.canvas.addons.get_tool_id(tool);
var G__45322__$1 = (((G__45322 == null))?null:localStorage.getItem(G__45322));
var G__45322__$2 = (((G__45322__$1 == null))?null:cljs.core.not_empty(G__45322__$1));
if((G__45322__$2 == null)){
return null;
} else {
return cljs.reader.read_string.cljs$core$IFn$_invoke$arity$1(G__45322__$2);
}
}catch (e45321){var _e = e45321;
return null;
}});
portfolio.ui.canvas.addons.get_default_value = (function portfolio$ui$canvas$addons$get_default_value(tool){
var or__5002__auto__ = (cljs.core.truth_(new cljs.core.Keyword(null,"persist?","persist?",-1772568760).cljs$core$IFn$_invoke$arity$1(tool))?portfolio.ui.canvas.addons.get_persisted_value(tool):null);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"default-value","default-value",232220170).cljs$core$IFn$_invoke$arity$1(tool);
}
});
portfolio.ui.canvas.addons.get_global_value = (function portfolio$ui$canvas$addons$get_global_value(state,tool){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tools","tools",-1241731990),portfolio.ui.canvas.addons.get_tool_id(tool),new cljs.core.Keyword(null,"value","value",305978217)], null));
});
portfolio.ui.canvas.addons.get_pane_value = (function portfolio$ui$canvas$addons$get_pane_value(state,tool,pane_id){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"panes","panes",-721909923),pane_id,portfolio.ui.canvas.addons.get_tool_id(tool),new cljs.core.Keyword(null,"value","value",305978217)], null));
});
portfolio.ui.canvas.addons.get_tool_value = (function portfolio$ui$canvas$addons$get_tool_value(var_args){
var args__5732__auto__ = [];
var len__5726__auto___45515 = arguments.length;
var i__5727__auto___45516 = (0);
while(true){
if((i__5727__auto___45516 < len__5726__auto___45515)){
args__5732__auto__.push((arguments[i__5727__auto___45516]));

var G__45517 = (i__5727__auto___45516 + (1));
i__5727__auto___45516 = G__45517;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return portfolio.ui.canvas.addons.get_tool_value.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(portfolio.ui.canvas.addons.get_tool_value.cljs$core$IFn$_invoke$arity$variadic = (function (state,tool,p__45341){
var vec__45342 = p__45341;
var pane_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45342,(0),null);
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([portfolio.ui.canvas.addons.get_global_value(state,tool),(cljs.core.truth_(pane_id)?portfolio.ui.canvas.addons.get_pane_value(state,tool,pane_id):null)], 0));
}));

(portfolio.ui.canvas.addons.get_tool_value.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(portfolio.ui.canvas.addons.get_tool_value.cljs$lang$applyTo = (function (seq45336){
var G__45337 = cljs.core.first(seq45336);
var seq45336__$1 = cljs.core.next(seq45336);
var G__45338 = cljs.core.first(seq45336__$1);
var seq45336__$2 = cljs.core.next(seq45336__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45337,G__45338,seq45336__$2);
}));

portfolio.ui.canvas.addons.get_current_value = (function portfolio$ui$canvas$addons$get_current_value(state,tool,p__45347){
var map__45348 = p__45347;
var map__45348__$1 = cljs.core.__destructure_map(map__45348);
var pane_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45348__$1,new cljs.core.Keyword(null,"pane-id","pane-id",28980857));
var pane_options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45348__$1,new cljs.core.Keyword(null,"pane-options","pane-options",-1713668629));
var or__5002__auto__ = (function (){var temp__5823__auto__ = cljs.core.seq(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.keys,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.map_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(tool)))], 0)));
if(temp__5823__auto__){
var ks = temp__5823__auto__;
return cljs.core.not_empty(cljs.core.select_keys(pane_options,ks));
} else {
return null;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = portfolio.ui.canvas.addons.get_tool_value.cljs$core$IFn$_invoke$arity$variadic(state,tool,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([pane_id], 0));
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return portfolio.ui.canvas.addons.get_default_value(tool);
}
}
});
portfolio.ui.canvas.addons.get_set_actions = (function portfolio$ui$canvas$addons$get_set_actions(state,tool,pane_id,v){
var id = portfolio.ui.canvas.addons.get_tool_id(tool);
var global_QMARK_ = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"global?","global?",-2022837689).cljs$core$IFn$_invoke$arity$1(tool);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (!(portfolio.ui.layout.split_screen_QMARK_(state)));
}
})();
var G__45357 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"panes","panes",-721909923),pane_id,id,new cljs.core.Keyword(null,"value","value",305978217)], null),v], null)], null);
var G__45357__$1 = (cljs.core.truth_(global_QMARK_)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__45357,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tools","tools",-1241731990),id,new cljs.core.Keyword(null,"value","value",305978217)], null),v], null)):G__45357);
if(cljs.core.truth_((function (){var and__5000__auto__ = global_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return new cljs.core.Keyword(null,"persist?","persist?",-1772568760).cljs$core$IFn$_invoke$arity$1(tool);
} else {
return and__5000__auto__;
}
})())){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__45357__$1,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"save-in-local-storage","save-in-local-storage",1733717684),id,v], null));
} else {
return G__45357__$1;
}
});
portfolio.ui.canvas.addons.get_clear_actions = (function portfolio$ui$canvas$addons$get_clear_actions(state,tool,pane_id){
var id = portfolio.ui.canvas.addons.get_tool_id(tool);
var global_QMARK_ = (!(portfolio.ui.layout.split_screen_QMARK_(state)));
var G__45358 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"panes","panes",-721909923),pane_id,id,new cljs.core.Keyword(null,"value","value",305978217)], null)], null)], null);
var G__45358__$1 = ((global_QMARK_)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__45358,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tools","tools",-1241731990),id,new cljs.core.Keyword(null,"value","value",305978217)], null)], null)):G__45358);
if(cljs.core.truth_((function (){var and__5000__auto__ = global_QMARK_;
if(and__5000__auto__){
return new cljs.core.Keyword(null,"persist?","persist?",-1772568760).cljs$core$IFn$_invoke$arity$1(tool);
} else {
return and__5000__auto__;
}
})())){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__45358__$1,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"save-in-local-storage","save-in-local-storage",1733717684),id,null], null));
} else {
return G__45358__$1;
}
});
portfolio.ui.canvas.addons.get_expand_path = (function portfolio$ui$canvas$addons$get_expand_path(vid){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("canvas","tools","canvas/tools",-491389486),vid,new cljs.core.Keyword(null,"expanded","expanded",-3020742)], null);
});
portfolio.ui.canvas.addons.get_custom_tool_source_title = (function portfolio$ui$canvas$addons$get_custom_tool_source_title(p__45366){
var vec__45367 = p__45366;
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45367,(0),null);
var G__45370 = source;
var G__45370__$1 = (((G__45370 instanceof cljs.core.Keyword))?G__45370.fqn:null);
switch (G__45370__$1) {
case "scene":
return "Scene config";

break;
case "collection":
return "Collection config";

break;
case "state-layout":
return "Global config";

break;
case "view":
return "Canvas config";

break;
case "portfolio.ui.layout/gallery-default":
return "Default config (gallery)";

break;
case "portfolio.ui.layout/default":
return "Default config";

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45370__$1)].join('')));

}
});
portfolio.ui.canvas.addons.prepare_tool_menu = (function portfolio$ui$canvas$addons$prepare_tool_menu(tool,state,pane){
var current_value = portfolio.ui.canvas.addons.get_current_value(state,tool,pane);
var custom_options = (cljs.core.truth_((function (){var and__5000__auto__ = current_value;
if(cljs.core.truth_(and__5000__auto__)){
return (!(cljs.core.contains_QMARK_(cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(tool))),current_value)));
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),portfolio.ui.canvas.addons.get_custom_tool_source_title(new cljs.core.Keyword(null,"config-source","config-source",-1282385545).cljs$core$IFn$_invoke$arity$1(pane)),new cljs.core.Keyword(null,"value","value",305978217),current_value,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),true], null)], null):null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"options","options",99638489),(function (){var iter__5480__auto__ = (function portfolio$ui$canvas$addons$prepare_tool_menu_$_iter__45375(s__45376){
return (new cljs.core.LazySeq(null,(function (){
var s__45376__$1 = s__45376;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__45376__$1);
if(temp__5823__auto__){
var s__45376__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__45376__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__45376__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__45378 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__45377 = (0);
while(true){
if((i__45377 < size__5479__auto__)){
var map__45409 = cljs.core._nth(c__5478__auto__,i__45377);
var map__45409__$1 = cljs.core.__destructure_map(map__45409);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45409__$1,new cljs.core.Keyword(null,"title","title",636505583));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45409__$1,new cljs.core.Keyword(null,"value","value",305978217));
var disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45409__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181));
cljs.core.chunk_append(b__45378,(function (){var selected_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(value,current_value);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"selected?","selected?",-742502788),selected_QMARK_,new cljs.core.Keyword(null,"actions","actions",-812656882),(cljs.core.truth_(disabled_QMARK_)?null:cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core.ifn_QMARK_(new cljs.core.Keyword(null,"on-select","on-select",-192407950).cljs$core$IFn$_invoke$arity$1(tool)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("fn","call","fn/call",-519998786),new cljs.core.Keyword(null,"on-select","on-select",-192407950).cljs$core$IFn$_invoke$arity$1(tool),value], null):null)], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(((selected_QMARK_)?portfolio.ui.canvas.addons.get_clear_actions(state,tool,new cljs.core.Keyword(null,"pane-id","pane-id",28980857).cljs$core$IFn$_invoke$arity$1(pane)):portfolio.ui.canvas.addons.get_set_actions(state,tool,new cljs.core.Keyword(null,"pane-id","pane-id",28980857).cljs$core$IFn$_invoke$arity$1(pane),value)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),portfolio.ui.canvas.addons.get_expand_path(new cljs.core.Keyword(null,"pane-id","pane-id",28980857).cljs$core$IFn$_invoke$arity$1(pane))], null)], null)))))], null);
})());

var G__45564 = (i__45377 + (1));
i__45377 = G__45564;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__45378),portfolio$ui$canvas$addons$prepare_tool_menu_$_iter__45375(cljs.core.chunk_rest(s__45376__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__45378),null);
}
} else {
var map__45428 = cljs.core.first(s__45376__$2);
var map__45428__$1 = cljs.core.__destructure_map(map__45428);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45428__$1,new cljs.core.Keyword(null,"title","title",636505583));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45428__$1,new cljs.core.Keyword(null,"value","value",305978217));
var disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45428__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181));
return cljs.core.cons((function (){var selected_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(value,current_value);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"selected?","selected?",-742502788),selected_QMARK_,new cljs.core.Keyword(null,"actions","actions",-812656882),(cljs.core.truth_(disabled_QMARK_)?null:cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core.ifn_QMARK_(new cljs.core.Keyword(null,"on-select","on-select",-192407950).cljs$core$IFn$_invoke$arity$1(tool)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("fn","call","fn/call",-519998786),new cljs.core.Keyword(null,"on-select","on-select",-192407950).cljs$core$IFn$_invoke$arity$1(tool),value], null):null)], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(((selected_QMARK_)?portfolio.ui.canvas.addons.get_clear_actions(state,tool,new cljs.core.Keyword(null,"pane-id","pane-id",28980857).cljs$core$IFn$_invoke$arity$1(pane)):portfolio.ui.canvas.addons.get_set_actions(state,tool,new cljs.core.Keyword(null,"pane-id","pane-id",28980857).cljs$core$IFn$_invoke$arity$1(pane),value)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),portfolio.ui.canvas.addons.get_expand_path(new cljs.core.Keyword(null,"pane-id","pane-id",28980857).cljs$core$IFn$_invoke$arity$1(pane))], null)], null)))))], null);
})(),portfolio$ui$canvas$addons$prepare_tool_menu_$_iter__45375(cljs.core.rest(s__45376__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(tool),custom_options));
})()], null);
});
portfolio.ui.canvas.addons.get_tool_title = (function portfolio$ui$canvas$addons$get_tool_title(state,tool,pane){
var or__5002__auto__ = ((cljs.core.ifn_QMARK_(new cljs.core.Keyword(null,"prepare-title","prepare-title",-384904958).cljs$core$IFn$_invoke$arity$1(tool)))?(function (){var f = new cljs.core.Keyword(null,"prepare-title","prepare-title",-384904958).cljs$core$IFn$_invoke$arity$1(tool);
var G__45456 = portfolio.ui.canvas.addons.get_current_value(state,tool,pane);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__45456) : f.call(null, G__45456));
})():null);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(tool);
}
});
portfolio.ui.canvas.addons.prepare_toolbar_menu_button = (function portfolio$ui$canvas$addons$prepare_toolbar_menu_button(tool,state,pane){
var expand_path = portfolio.ui.canvas.addons.get_expand_path(new cljs.core.Keyword(null,"pane-id","pane-id",28980857).cljs$core$IFn$_invoke$arity$1(pane));
var expanded_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,expand_path));
return cljs.core.with_meta(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"text","text",-1790561697),(cljs.core.truth_(new cljs.core.Keyword(null,"icon","icon",1679606541).cljs$core$IFn$_invoke$arity$1(tool))?null:portfolio.ui.canvas.addons.get_tool_title(state,tool,pane)),new cljs.core.Keyword(null,"icon","icon",1679606541),new cljs.core.Keyword(null,"icon","icon",1679606541).cljs$core$IFn$_invoke$arity$1(tool),new cljs.core.Keyword(null,"title","title",636505583),(cljs.core.truth_(new cljs.core.Keyword(null,"icon","icon",1679606541).cljs$core$IFn$_invoke$arity$1(tool))?portfolio.ui.canvas.addons.get_tool_title(state,tool,pane):null),new cljs.core.Keyword(null,"actions","actions",-812656882),((expanded_QMARK_)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),expand_path], null)], null):new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),expand_path,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool)], null)], null)),new cljs.core.Keyword(null,"menu","menu",352255198),((expanded_QMARK_)?portfolio.ui.canvas.addons.prepare_tool_menu(tool,state,pane):null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol("portfolio.ui.canvas.protocols","render-toolbar-button","portfolio.ui.canvas.protocols/render-toolbar-button",214419771,null),new cljs.core.Var(function(){return portfolio.ui.components.canvas_toolbar_buttons.MenuButton;},new cljs.core.Symbol("portfolio.ui.components.canvas-toolbar-buttons","MenuButton","portfolio.ui.components.canvas-toolbar-buttons/MenuButton",1353896197,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"portfolio.ui.components.canvas-toolbar-buttons","portfolio.ui.components.canvas-toolbar-buttons",840330419,null),new cljs.core.Symbol(null,"MenuButton","MenuButton",249681575,null),"portfolio/ui/components/canvas_toolbar_buttons.cljs",27,1,7,7,cljs.core.List.EMPTY,"",(cljs.core.truth_(portfolio.ui.components.canvas_toolbar_buttons.MenuButton)?portfolio.ui.components.canvas_toolbar_buttons.MenuButton.cljs$lang$test:null)]))], null));
});
portfolio.ui.canvas.addons.create_toolbar_menu_button = (function portfolio$ui$canvas$addons$create_toolbar_menu_button(data){
var missing = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,data),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),null,new cljs.core.Keyword(null,"id","id",-1388402092),null,new cljs.core.Keyword(null,"options","options",99638489),null,new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613),null], null), null));
return cljs.core.with_meta((function (){var G__45486 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613));
if(cljs.core.seq(missing)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__45486,new cljs.core.Keyword(null,"problems","problems",2097327077),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"problem","problem",1168155148),new cljs.core.Keyword(null,"missing-keys","missing-keys",1110061005),new cljs.core.Keyword(null,"data","data",-232669377),cljs.core.set(missing),new cljs.core.Keyword(null,"message","message",-406056002),"Can't create toolbar menu button without keys"], null)], null));
} else {
return G__45486;
}
})(),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Symbol("portfolio.ui.canvas.protocols","prepare-toolbar-button","portfolio.ui.canvas.protocols/prepare-toolbar-button",-1774370808,null),new cljs.core.Var(function(){return portfolio.ui.canvas.addons.prepare_toolbar_menu_button;},new cljs.core.Symbol("portfolio.ui.canvas.addons","prepare-toolbar-menu-button","portfolio.ui.canvas.addons/prepare-toolbar-menu-button",1580553987,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"portfolio.ui.canvas.addons","portfolio.ui.canvas.addons",-683238776,null),new cljs.core.Symbol(null,"prepare-toolbar-menu-button","prepare-toolbar-menu-button",2050463894,null),"portfolio/ui/canvas/addons.cljs",34,1,100,100,cljs.core.list(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"tool","tool",341835057,null),new cljs.core.Symbol(null,"state","state",-348086572,null),new cljs.core.Symbol(null,"pane","pane",-1060985046,null)], null)),null,(cljs.core.truth_(portfolio.ui.canvas.addons.prepare_toolbar_menu_button)?portfolio.ui.canvas.addons.prepare_toolbar_menu_button.cljs$lang$test:null)])),new cljs.core.Symbol("portfolio.ui.canvas.protocols","get-tool-value","portfolio.ui.canvas.protocols/get-tool-value",732248337,null),(function (tool,state,pane_id){
return portfolio.ui.canvas.addons.get_tool_value.cljs$core$IFn$_invoke$arity$variadic(state,tool,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([pane_id], 0));
}),new cljs.core.Symbol("portfolio.ui.canvas.protocols","prepare-canvas","portfolio.ui.canvas.protocols/prepare-canvas",-294584957,null),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (function (_,___$1,___$2){
return null;
});
}
})(),new cljs.core.Symbol("portfolio.ui.canvas.protocols","finalize-canvas","portfolio.ui.canvas.protocols/finalize-canvas",468082050,null),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"finalize-canvas","finalize-canvas",1918696852).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (function (_,___$1,___$2){
return null;
});
}
})()], null));
});
portfolio.ui.canvas.addons.create_canvas_extension = (function portfolio$ui$canvas$addons$create_canvas_extension(data){
if(cljs.core.truth_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(data))){
} else {
throw (new Error(["Assert failed: ","Can't create viewport extension without :id","\n","(:id data)"].join('')));
}

if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"finalize-canvas","finalize-canvas",1918696852).cljs$core$IFn$_invoke$arity$1(data);
}
})())){
} else {
throw (new Error(["Assert failed: ","Can't create viewport extension without neither :prepare-canvas nor :finalize-canvas","\n","(or (:prepare-canvas data) (:finalize-canvas data))"].join('')));
}

return cljs.core.with_meta(data,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol("portfolio.ui.canvas.protocols","prepare-canvas","portfolio.ui.canvas.protocols/prepare-canvas",-294584957,null),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (function (_,___$1,___$2){
return null;
});
}
})(),new cljs.core.Symbol("portfolio.ui.canvas.protocols","finalize-canvas","portfolio.ui.canvas.protocols/finalize-canvas",468082050,null),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"finalize-canvas","finalize-canvas",1918696852).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (function (_,___$1,___$2){
return null;
});
}
})()], null));
});
portfolio.ui.canvas.addons.create_action_button = (function portfolio$ui$canvas$addons$create_action_button(data){
var seq__45493_45642 = cljs.core.seq(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"get-actions","get-actions",396936459),null,new cljs.core.Keyword(null,"title","title",636505583),null,new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613),null], null), null));
var chunk__45494_45643 = null;
var count__45495_45644 = (0);
var i__45496_45645 = (0);
while(true){
if((i__45496_45645 < count__45495_45644)){
var k_45646 = chunk__45494_45643.cljs$core$IIndexed$_nth$arity$2(null, i__45496_45645);
if(cljs.core.truth_((k_45646.cljs$core$IFn$_invoke$arity$1 ? k_45646.cljs$core$IFn$_invoke$arity$1(data) : k_45646.call(null, data)))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("Can't create toolbar action button without key",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"k","k",-2146297393),k_45646,new cljs.core.Keyword(null,"data","data",-232669377),data], null));
}


var G__45648 = seq__45493_45642;
var G__45649 = chunk__45494_45643;
var G__45650 = count__45495_45644;
var G__45651 = (i__45496_45645 + (1));
seq__45493_45642 = G__45648;
chunk__45494_45643 = G__45649;
count__45495_45644 = G__45650;
i__45496_45645 = G__45651;
continue;
} else {
var temp__5823__auto___45652 = cljs.core.seq(seq__45493_45642);
if(temp__5823__auto___45652){
var seq__45493_45653__$1 = temp__5823__auto___45652;
if(cljs.core.chunked_seq_QMARK_(seq__45493_45653__$1)){
var c__5525__auto___45654 = cljs.core.chunk_first(seq__45493_45653__$1);
var G__45655 = cljs.core.chunk_rest(seq__45493_45653__$1);
var G__45656 = c__5525__auto___45654;
var G__45657 = cljs.core.count(c__5525__auto___45654);
var G__45658 = (0);
seq__45493_45642 = G__45655;
chunk__45494_45643 = G__45656;
count__45495_45644 = G__45657;
i__45496_45645 = G__45658;
continue;
} else {
var k_45659 = cljs.core.first(seq__45493_45653__$1);
if(cljs.core.truth_((k_45659.cljs$core$IFn$_invoke$arity$1 ? k_45659.cljs$core$IFn$_invoke$arity$1(data) : k_45659.call(null, data)))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("Can't create toolbar action button without key",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"k","k",-2146297393),k_45659,new cljs.core.Keyword(null,"data","data",-232669377),data], null));
}


var G__45662 = cljs.core.next(seq__45493_45653__$1);
var G__45663 = null;
var G__45664 = (0);
var G__45665 = (0);
seq__45493_45642 = G__45662;
chunk__45494_45643 = G__45663;
count__45495_45644 = G__45664;
i__45496_45645 = G__45665;
continue;
}
} else {
}
}
break;
}

var show_QMARK_ = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"show?","show?",1543842127).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.constantly(true);
}
})();
return cljs.core.with_meta(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(data,new cljs.core.Keyword(null,"show?","show?",1543842127),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"get-actions","get-actions",396936459),new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613)], 0)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol("portfolio.ui.canvas.protocols","prepare-toolbar-button","portfolio.ui.canvas.protocols/prepare-toolbar-button",-1774370808,null),(function (tool,state,options){
if(cljs.core.truth_((show_QMARK_.cljs$core$IFn$_invoke$arity$3 ? show_QMARK_.cljs$core$IFn$_invoke$arity$3(tool,state,options) : show_QMARK_.call(null, tool,state,options)))){
return cljs.core.with_meta(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"text","text",-1790561697),(cljs.core.truth_(new cljs.core.Keyword(null,"icon","icon",1679606541).cljs$core$IFn$_invoke$arity$1(data))?null:new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(data)),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"icon","icon",1679606541),new cljs.core.Keyword(null,"icon","icon",1679606541).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"actions","actions",-812656882),(function (){var fexpr__45507 = new cljs.core.Keyword(null,"get-actions","get-actions",396936459).cljs$core$IFn$_invoke$arity$1(data);
return (fexpr__45507.cljs$core$IFn$_invoke$arity$3 ? fexpr__45507.cljs$core$IFn$_invoke$arity$3(tool,state,options) : fexpr__45507.call(null, tool,state,options));
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol("portfolio.ui.canvas.protocols","render-toolbar-button","portfolio.ui.canvas.protocols/render-toolbar-button",214419771,null),new cljs.core.Var(function(){return portfolio.ui.components.canvas_toolbar_buttons.MenuButton;},new cljs.core.Symbol("portfolio.ui.components.canvas-toolbar-buttons","MenuButton","portfolio.ui.components.canvas-toolbar-buttons/MenuButton",1353896197,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"portfolio.ui.components.canvas-toolbar-buttons","portfolio.ui.components.canvas-toolbar-buttons",840330419,null),new cljs.core.Symbol(null,"MenuButton","MenuButton",249681575,null),"portfolio/ui/components/canvas_toolbar_buttons.cljs",27,1,7,7,cljs.core.List.EMPTY,"",(cljs.core.truth_(portfolio.ui.components.canvas_toolbar_buttons.MenuButton)?portfolio.ui.components.canvas_toolbar_buttons.MenuButton.cljs$lang$test:null)]))], null));
} else {
return null;
}
})], null));
});

//# sourceMappingURL=portfolio.ui.canvas.addons.js.map
