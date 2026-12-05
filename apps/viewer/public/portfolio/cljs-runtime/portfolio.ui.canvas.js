goog.provide('portfolio.ui.canvas');
portfolio.ui.canvas.view_impl = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol("portfolio.ui.view","render-view","portfolio.ui.view/render-view",657855785,null),new cljs.core.Var(function(){return portfolio.ui.components.canvas.CanvasView;},new cljs.core.Symbol("portfolio.ui.components.canvas","CanvasView","portfolio.ui.components.canvas/CanvasView",1850747569,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"portfolio.ui.components.canvas","portfolio.ui.components.canvas",-1179967811,null),new cljs.core.Symbol(null,"CanvasView","CanvasView",1270527477,null),"portfolio/ui/components/canvas.cljs",27,1,402,402,cljs.core.List.EMPTY,"",(cljs.core.truth_(portfolio.ui.components.canvas.CanvasView)?portfolio.ui.components.canvas.CanvasView.cljs$lang$test:null)]))], null);
portfolio.ui.canvas.get_current_addon = (function portfolio$ui$canvas$get_current_addon(location,addons){
var or__5002__auto__ = (function (){var temp__5823__auto__ = (function (){var G__46803 = location;
var G__46803__$1 = (((G__46803 == null))?null:new cljs.core.Keyword(null,"query-params","query-params",900640534).cljs$core$IFn$_invoke$arity$1(G__46803));
var G__46803__$2 = (((G__46803__$1 == null))?null:new cljs.core.Keyword(null,"addon","addon",931813532).cljs$core$IFn$_invoke$arity$1(G__46803__$1));
if((G__46803__$2 == null)){
return null;
} else {
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(G__46803__$2);
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var id = temp__5823__auto__;
return cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.createAsIfByAssoc([id]),new cljs.core.Keyword(null,"id","id",-1388402092)),addons));
} else {
return null;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.first(addons);
}
});
portfolio.ui.canvas.prepare_panel = (function portfolio$ui$canvas$prepare_panel(state,location,scene,addons){
var current_addon = portfolio.ui.canvas.get_current_addon(location,addons);
var minimize_path = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("canvas","panel","canvas/panel",892496792),new cljs.core.Keyword(null,"minimized?","minimized?",1807883709)], null);
var content = portfolio.ui.canvas.protocols.prepare_panel_content(current_addon,state,scene);
var minimized_QMARK_ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(state,minimize_path,cljs.core.not(content));
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tabs","tabs",-779855354),(function (){var iter__5480__auto__ = (function portfolio$ui$canvas$prepare_panel_$_iter__46835(s__46836){
return (new cljs.core.LazySeq(null,(function (){
var s__46836__$1 = s__46836;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__46836__$1);
if(temp__5823__auto__){
var s__46836__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__46836__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__46836__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__46838 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__46837 = (0);
while(true){
if((i__46837 < size__5479__auto__)){
var addon = cljs.core._nth(c__5478__auto__,i__46837);
cljs.core.chunk_append(b__46838,(function (){var G__46848 = addon;
var G__46848__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_addon,addon))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46848,new cljs.core.Keyword(null,"selected?","selected?",-742502788),true):G__46848);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(current_addon,addon)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46848__$1,new cljs.core.Keyword(null,"url","url",276297046),portfolio.ui.routes.get_addon_url(location,addon));
} else {
return G__46848__$1;
}
})());

var G__47300 = (i__46837 + (1));
i__46837 = G__47300;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__46838),portfolio$ui$canvas$prepare_panel_$_iter__46835(cljs.core.chunk_rest(s__46836__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__46838),null);
}
} else {
var addon = cljs.core.first(s__46836__$2);
return cljs.core.cons((function (){var G__46852 = addon;
var G__46852__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_addon,addon))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46852,new cljs.core.Keyword(null,"selected?","selected?",-742502788),true):G__46852);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(current_addon,addon)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46852__$1,new cljs.core.Keyword(null,"url","url",276297046),portfolio.ui.routes.get_addon_url(location,addon));
} else {
return G__46852__$1;
}
})(),portfolio$ui$canvas$prepare_panel_$_iter__46835(cljs.core.rest(s__46836__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(addons);
})(),new cljs.core.Keyword(null,"minimized?","minimized?",1807883709),minimized_QMARK_,new cljs.core.Keyword(null,"button","button",1456579943),(cljs.core.truth_(minimized_QMARK_)?new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"text","text",-1790561697),"Maximize",new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),minimize_path], null)], null),new cljs.core.Keyword(null,"direction","direction",-633359395),new cljs.core.Keyword(null,"up","up",-269712113)], null):new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"text","text",-1790561697),"Minimize",new cljs.core.Keyword(null,"direction","direction",-633359395),new cljs.core.Keyword(null,"down","down",1565245570),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),minimize_path,true], null)], null)], null)),new cljs.core.Keyword(null,"content","content",15833224),content], null);
});
portfolio.ui.canvas.get_tool_defaults = (function portfolio$ui$canvas$get_tool_defaults(tools){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,cljs.core.map.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.addons.get_default_value,tools));
});
portfolio.ui.canvas.toolbar_value_QMARK_ = (function portfolio$ui$canvas$toolbar_value_QMARK_(tool){
var or__5002__auto__ = (((!((tool == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === tool.portfolio$ui$canvas$protocols$ICanvasToolValue$))))?true:(((!tool.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasToolValue,tool):false)):cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasToolValue,tool));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return cljs.core.ifn_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(tool),new cljs.core.Symbol("portfolio.ui.canvas.protocols","get-tool-value","portfolio.ui.canvas.protocols/get-tool-value",732248337,null)));
}
});
portfolio.ui.canvas.get_tool_values = (function portfolio$ui$canvas$get_tool_values(state,id,tools){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__46894_SHARP_){
return portfolio.ui.canvas.protocols.get_tool_value(p1__46894_SHARP_,state,id);
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.toolbar_value_QMARK_,tools)));
});
portfolio.ui.canvas.prepare_error = (function portfolio$ui$canvas$prepare_error(var_args){
var args__5732__auto__ = [];
var len__5726__auto___47301 = arguments.length;
var i__5727__auto___47302 = (0);
while(true){
if((i__5727__auto___47302 < len__5726__auto___47301)){
args__5732__auto__.push((arguments[i__5727__auto___47302]));

var G__47303 = (i__5727__auto___47302 + (1));
i__5727__auto___47302 = G__47303;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return portfolio.ui.canvas.prepare_error.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(portfolio.ui.canvas.prepare_error.cljs$core$IFn$_invoke$arity$variadic = (function (p__46921,p__46922){
var map__46923 = p__46921;
var map__46923__$1 = cljs.core.__destructure_map(map__46923);
var exception = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46923__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46923__$1,new cljs.core.Keyword(null,"cause","cause",231901252));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46923__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var vec__46924 = p__46922;
var scene = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46924,(0),null);
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"message","message",-406056002),(function (){var or__5002__auto__ = exception.message;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.truth_(exception)){
return ["Exception was not an Error instance: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(exception)].join('');
} else {
return null;
}
}
})(),new cljs.core.Keyword(null,"data","data",-232669377),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__46903_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(p1__46903_SHARP_,new cljs.core.Keyword(null,"data","data",-232669377),portfolio.ui.code.code_str);
}),data),(function (){var temp__5823__auto__ = cljs.core.ex_data(exception);
if(cljs.core.truth_(temp__5823__auto__)){
var data__$1 = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"ex-data",new cljs.core.Keyword(null,"data","data",-232669377),portfolio.ui.code.code_str(data__$1)], null);
} else {
return null;
}
})()),(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"component-params","component-params",-1900426525).cljs$core$IFn$_invoke$arity$1(scene);
if(cljs.core.truth_(temp__5823__auto__)){
var params = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Component params",new cljs.core.Keyword(null,"data","data",-232669377),params], null);
} else {
return null;
}
})()),new cljs.core.Keyword(null,"stack","stack",-793405930),exception.stack,new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5002__auto__ = cause;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Failed to render component";
}
})()], null);
}));

(portfolio.ui.canvas.prepare_error.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(portfolio.ui.canvas.prepare_error.cljs$lang$applyTo = (function (seq46904){
var G__46905 = cljs.core.first(seq46904);
var seq46904__$1 = cljs.core.next(seq46904);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__46905,seq46904__$1);
}));

portfolio.ui.canvas.prepare_canvas = (function portfolio$ui$canvas$prepare_canvas(options,p__46960){
var map__46961 = p__46960;
var map__46961__$1 = cljs.core.__destructure_map(map__46961);
var canvas = map__46961__$1;
var scene = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46961__$1,new cljs.core.Keyword(null,"scene","scene",1523800415));
var f = new cljs.core.Keyword(null,"component-fn","component-fn",-266012750).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(canvas));
var map__46962 = scene;
var map__46962__$1 = cljs.core.__destructure_map(map__46962);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46962__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var component_params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46962__$1,new cljs.core.Keyword(null,"component-params","component-params",-1900426525));
var error = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(canvas,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scene","scene",1523800415),component_params,new cljs.core.Keyword(null,"runtime-error","runtime-error",-2116843646)], null));
var canvas__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(canvas,new cljs.core.Keyword(null,"opt","opt",-794706369),options);
var G__46966 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(canvas__$1,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scene","scene",1523800415),new cljs.core.Keyword(null,"rendered-data","rendered-data",1076820229),new cljs.core.Keyword(null,"options","options",99638489)], null),options);
var G__46966__$1 = ((cljs.core.ifn_QMARK_(f))?cljs.core.assoc_in(G__46966,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scene","scene",1523800415),new cljs.core.Keyword(null,"component-fn","component-fn",-266012750)], null),cljs.core.partial.cljs$core$IFn$_invoke$arity$2(f,options)):G__46966);
var G__46966__$2 = (((error == null))?cljs.core.assoc_in(G__46966__$1,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scene","scene",1523800415),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.Keyword(null,"report-render-error","report-render-error",-2098634445)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scenes","scenes",-425219404),id,component_params,new cljs.core.Keyword(null,"runtime-error","runtime-error",-2116843646)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"exception","exception",-335277064),new cljs.core.Keyword("action","exception","action/exception",-1254845906),new cljs.core.Keyword(null,"info","info",-317069002),new cljs.core.Keyword("action","info","action/info",-664115456),new cljs.core.Keyword(null,"cause","cause",231901252),new cljs.core.Keyword("action","cause","action/cause",1369441962)], null)], null)], null)):G__46966__$1);
if(cljs.core.truth_(error)){
return cljs.core.assoc_in(G__46966__$2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scene","scene",1523800415),new cljs.core.Keyword(null,"error","error",-978969032)], null),portfolio.ui.canvas.prepare_error.cljs$core$IFn$_invoke$arity$variadic(error,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([scene], 0)));
} else {
return G__46966__$2;
}
});
portfolio.ui.canvas.toolbar_button_QMARK_ = (function portfolio$ui$canvas$toolbar_button_QMARK_(tool){
var or__5002__auto__ = (((!((tool == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === tool.portfolio$ui$canvas$protocols$ICanvasToolbarButtonData$))))?true:(((!tool.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasToolbarButtonData,tool):false)):cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasToolbarButtonData,tool));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return cljs.core.ifn_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(tool),new cljs.core.Symbol("portfolio.ui.canvas.protocols","prepare-toolbar-button","portfolio.ui.canvas.protocols/prepare-toolbar-button",-1774370808,null)));
}
});
portfolio.ui.canvas.dark_QMARK_ = (function portfolio$ui$canvas$dark_QMARK_(background){
if(cljs.core.truth_(background)){
return (new cljs.core.Keyword(null,"l","l",1395893423).cljs$core$IFn$_invoke$arity$1(portfolio.ui.color.rgb__GT_hsl(portfolio.ui.color.__GT_rgb(background))) < (40));
} else {
return null;
}
});
portfolio.ui.canvas.create_button_groups = (function portfolio$ui$canvas$create_button_groups(buttons){
var buttons__$1 = buttons;
var grouped = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.group_by(new cljs.core.Keyword(null,"button-group","button-group",-1532145548),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"button-group","button-group",-1532145548),buttons__$1)));
var res = cljs.core.PersistentVector.EMPTY;
while(true){
var temp__5821__auto__ = cljs.core.first(buttons__$1);
if(cljs.core.truth_(temp__5821__auto__)){
var map__46991 = temp__5821__auto__;
var map__46991__$1 = cljs.core.__destructure_map(map__46991);
var button = map__46991__$1;
var button_group = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46991__$1,new cljs.core.Keyword(null,"button-group","button-group",-1532145548));
var G__47332 = cljs.core.next(buttons__$1);
var G__47333 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(grouped,button_group);
var G__47334 = (((button_group == null))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res,button):(cljs.core.truth_((grouped.cljs$core$IFn$_invoke$arity$1 ? grouped.cljs$core$IFn$_invoke$arity$1(button_group) : grouped.call(null, button_group)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res,cljs.core.with_meta(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"buttons","buttons",-1953831197),(grouped.cljs$core$IFn$_invoke$arity$1 ? grouped.cljs$core$IFn$_invoke$arity$1(button_group) : grouped.call(null, button_group))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol("portfolio.ui.canvas.protocols","render-toolbar-button","portfolio.ui.canvas.protocols/render-toolbar-button",214419771,null),new cljs.core.Var(function(){return portfolio.ui.components.canvas_toolbar_buttons.ButtonGroup;},new cljs.core.Symbol("portfolio.ui.components.canvas-toolbar-buttons","ButtonGroup","portfolio.ui.components.canvas-toolbar-buttons/ButtonGroup",-873134790,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"portfolio.ui.components.canvas-toolbar-buttons","portfolio.ui.components.canvas-toolbar-buttons",840330419,null),new cljs.core.Symbol(null,"ButtonGroup","ButtonGroup",-309978472,null),"portfolio/ui/components/canvas_toolbar_buttons.cljs",28,1,33,33,cljs.core.List.EMPTY,"",(cljs.core.truth_(portfolio.ui.components.canvas_toolbar_buttons.ButtonGroup)?portfolio.ui.components.canvas_toolbar_buttons.ButtonGroup.cljs$lang$test:null)]))], null))):res
));
buttons__$1 = G__47332;
grouped = G__47333;
res = G__47334;
continue;
} else {
return res;
}
break;
}
});
portfolio.ui.canvas.specifically_sized_QMARK_ = (function portfolio$ui$canvas$specifically_sized_QMARK_(p__46998){
var map__46999 = p__46998;
var map__46999__$1 = cljs.core.__destructure_map(map__46999);
var width = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46999__$1,new cljs.core.Keyword("viewport","width","viewport/width",809992237));
var height = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46999__$1,new cljs.core.Keyword("viewport","height","viewport/height",1951335772));
return ((typeof width === 'number') || (typeof height === 'number'));
});
portfolio.ui.canvas.prepare_pane = (function portfolio$ui$canvas$prepare_pane(state,view,ctx){
var temp__5823__auto__ = cljs.core.seq(new cljs.core.Keyword(null,"scenes","scenes",-425219404).cljs$core$IFn$_invoke$arity$1(ctx));
if(temp__5823__auto__){
var scenes = temp__5823__auto__;
var buttons = portfolio.ui.canvas.create_button_groups(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p1__47003_SHARP_){
return portfolio.ui.canvas.protocols.prepare_toolbar_button(p1__47003_SHARP_,state,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(ctx,new cljs.core.Keyword(null,"scenes","scenes",-425219404)));
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.toolbar_button_QMARK_,new cljs.core.Keyword(null,"tools","tools",-1241731990).cljs$core$IFn$_invoke$arity$1(view))));
var background = new cljs.core.Keyword("background","background-color","background/background-color",1902638780).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"pane-options","pane-options",-1713668629).cljs$core$IFn$_invoke$arity$1(ctx));
var G__47011 = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"kind","kind",-717265803),new cljs.core.Keyword(null,"pane","pane",1593450723),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"pane-id","pane-id",28980857).cljs$core$IFn$_invoke$arity$1(ctx),new cljs.core.Keyword(null,"canvases","canvases",-441653731),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.prepare_canvas,new cljs.core.Keyword(null,"pane-options","pane-options",-1713668629).cljs$core$IFn$_invoke$arity$1(ctx)),scenes),new cljs.core.Keyword(null,"class-name","class-name",945142584),(cljs.core.truth_(portfolio.ui.canvas.dark_QMARK_(background))?new cljs.core.Keyword(null,"dark","dark",1818973999):new cljs.core.Keyword(null,"light","light",1918998747))], null);
var G__47011__$1 = ((cljs.core.seq(buttons))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47011,new cljs.core.Keyword(null,"toolbar","toolbar",-1172789065),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"buttons","buttons",-1953831197),buttons], null)):G__47011);
if((((!(portfolio.ui.canvas.specifically_sized_QMARK_(new cljs.core.Keyword(null,"pane-options","pane-options",-1713668629).cljs$core$IFn$_invoke$arity$1(ctx))))) && (cljs.core.not(new cljs.core.Keyword(null,"gallery?","gallery?",-905074488).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"layout","layout",-2120940921).cljs$core$IFn$_invoke$arity$1(ctx)))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47011__$1,new cljs.core.Keyword(null,"background","background",-863952629),background);
} else {
return G__47011__$1;
}
} else {
return null;
}
});
portfolio.ui.canvas.canvas_tool_QMARK_ = (function portfolio$ui$canvas$canvas_tool_QMARK_(tool){
var or__5002__auto__ = (((!((tool == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === tool.portfolio$ui$canvas$protocols$ICanvasTool$))))?true:(((!tool.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasTool,tool):false)):cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasTool,tool));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return ((cljs.core.ifn_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(tool),new cljs.core.Symbol("portfolio.ui.canvas.protocols","prepare-canvas","portfolio.ui.canvas.protocols/prepare-canvas",-294584957,null)))) && (cljs.core.ifn_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(tool),new cljs.core.Symbol("portfolio.ui.canvas.protocols","finalize-canvas","portfolio.ui.canvas.protocols/finalize-canvas",468082050,null)))));
}
});
portfolio.ui.canvas.pane_prepper_QMARK_ = (function portfolio$ui$canvas$pane_prepper_QMARK_(tool){
var or__5002__auto__ = (((!((tool == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === tool.portfolio$ui$canvas$protocols$ICanvasToolPaneMiddleware$))))?true:(((!tool.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasToolPaneMiddleware,tool):false)):cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasToolPaneMiddleware,tool));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return cljs.core.ifn_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(tool),new cljs.core.Symbol("portfolio.ui.canvas.protocols","prepare-pane","portfolio.ui.canvas.protocols/prepare-pane",351871543,null)));
}
});
portfolio.ui.canvas.prepare_scenes = (function portfolio$ui$canvas$prepare_scenes(state,location,view,layout,scenes){
var iter__5480__auto__ = (function portfolio$ui$canvas$prepare_scenes_$_iter__47037(s__47038){
return (new cljs.core.LazySeq(null,(function (){
var s__47038__$1 = s__47038;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__47038__$1);
if(temp__5823__auto__){
var s__47038__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__47038__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__47038__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__47040 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__47039 = (0);
while(true){
if((i__47039 < size__5479__auto__)){
var scene = cljs.core._nth(c__5478__auto__,i__47039);
cljs.core.chunk_append(b__47040,(function (){var tools = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.canvas_tool_QMARK_,new cljs.core.Keyword(null,"tools","tools",-1241731990).cljs$core$IFn$_invoke$arity$1(view));
var G__47053 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"scene","scene",1523800415),portfolio.ui.scene.prep_scene_fn(state,scene)], null);
var G__47053__$1 = ((cljs.core.seq(new cljs.core.Keyword(null,"css-paths","css-paths",582305563).cljs$core$IFn$_invoke$arity$1(state)))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47053,new cljs.core.Keyword(null,"css-paths","css-paths",582305563),new cljs.core.Keyword(null,"css-paths","css-paths",582305563).cljs$core$IFn$_invoke$arity$1(state)):G__47053);
var G__47053__$2 = (cljs.core.truth_(new cljs.core.Keyword(null,"canvas-path","canvas-path",658132618).cljs$core$IFn$_invoke$arity$1(state))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47053__$1,new cljs.core.Keyword(null,"canvas-path","canvas-path",658132618),new cljs.core.Keyword(null,"canvas-path","canvas-path",658132618).cljs$core$IFn$_invoke$arity$1(state)):G__47053__$1);
var G__47053__$3 = ((cljs.core.seq(tools))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47053__$2,new cljs.core.Keyword(null,"tools","tools",-1241731990),tools):G__47053__$2);
var G__47053__$4 = (cljs.core.truth_(new cljs.core.Keyword(null,"docs","docs",-1974280502).cljs$core$IFn$_invoke$arity$1(scene))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__47053__$3,new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(scene),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"docs","docs",-1974280502).cljs$core$IFn$_invoke$arity$1(scene)], 0)):G__47053__$3);
var G__47053__$5 = (cljs.core.truth_(new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(scene))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47053__$4,new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(scene)):G__47053__$4);
if(cljs.core.truth_(new cljs.core.Keyword(null,"gallery?","gallery?",-905074488).cljs$core$IFn$_invoke$arity$1(layout))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__47053__$5,new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(scene),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"url","url",276297046),portfolio.ui.routes.get_scene_url(location,scene)], 0));
} else {
return G__47053__$5;
}
})());

var G__47344 = (i__47039 + (1));
i__47039 = G__47344;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__47040),portfolio$ui$canvas$prepare_scenes_$_iter__47037(cljs.core.chunk_rest(s__47038__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__47040),null);
}
} else {
var scene = cljs.core.first(s__47038__$2);
return cljs.core.cons((function (){var tools = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.canvas_tool_QMARK_,new cljs.core.Keyword(null,"tools","tools",-1241731990).cljs$core$IFn$_invoke$arity$1(view));
var G__47062 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"scene","scene",1523800415),portfolio.ui.scene.prep_scene_fn(state,scene)], null);
var G__47062__$1 = ((cljs.core.seq(new cljs.core.Keyword(null,"css-paths","css-paths",582305563).cljs$core$IFn$_invoke$arity$1(state)))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47062,new cljs.core.Keyword(null,"css-paths","css-paths",582305563),new cljs.core.Keyword(null,"css-paths","css-paths",582305563).cljs$core$IFn$_invoke$arity$1(state)):G__47062);
var G__47062__$2 = (cljs.core.truth_(new cljs.core.Keyword(null,"canvas-path","canvas-path",658132618).cljs$core$IFn$_invoke$arity$1(state))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47062__$1,new cljs.core.Keyword(null,"canvas-path","canvas-path",658132618),new cljs.core.Keyword(null,"canvas-path","canvas-path",658132618).cljs$core$IFn$_invoke$arity$1(state)):G__47062__$1);
var G__47062__$3 = ((cljs.core.seq(tools))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47062__$2,new cljs.core.Keyword(null,"tools","tools",-1241731990),tools):G__47062__$2);
var G__47062__$4 = (cljs.core.truth_(new cljs.core.Keyword(null,"docs","docs",-1974280502).cljs$core$IFn$_invoke$arity$1(scene))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__47062__$3,new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(scene),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"docs","docs",-1974280502).cljs$core$IFn$_invoke$arity$1(scene)], 0)):G__47062__$3);
var G__47062__$5 = (cljs.core.truth_(new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(scene))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47062__$4,new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(scene)):G__47062__$4);
if(cljs.core.truth_(new cljs.core.Keyword(null,"gallery?","gallery?",-905074488).cljs$core$IFn$_invoke$arity$1(layout))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__47062__$5,new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(scene),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"url","url",276297046),portfolio.ui.routes.get_scene_url(location,scene)], 0));
} else {
return G__47062__$5;
}
})(),portfolio$ui$canvas$prepare_scenes_$_iter__47037(cljs.core.rest(s__47038__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(portfolio.ui.scene.sort_key,scenes));
});
portfolio.ui.canvas.prepare_layout_pane = (function portfolio$ui$canvas$prepare_layout_pane(state,view,ctx){
var f = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (f,tool){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(portfolio.ui.canvas.protocols.prepare_pane,tool,f);
}),portfolio.ui.canvas.prepare_pane,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.pane_prepper_QMARK_,new cljs.core.Keyword(null,"tools","tools",-1241731990).cljs$core$IFn$_invoke$arity$1(view)));
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(state,view,ctx) : f.call(null, state,view,ctx));
});
portfolio.ui.canvas.prepare_layout_xs = (function portfolio$ui$canvas$prepare_layout_xs(state,location,root_layout,source,view,scenes,path,opt){
if(cljs.core.truth_((function (){var G__47081 = new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(opt);
var fexpr__47080 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rows","rows",850049680),null,new cljs.core.Keyword(null,"cols","cols",-1914801295),null], null), null);
return (fexpr__47080.cljs$core$IFn$_invoke$arity$1 ? fexpr__47080.cljs$core$IFn$_invoke$arity$1(G__47081) : fexpr__47080.call(null, G__47081));
})())){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"kind","kind",-717265803),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(opt),new cljs.core.Keyword(null,"xs","xs",649443341),(function (){var n = cljs.core.count(new cljs.core.Keyword(null,"xs","xs",649443341).cljs$core$IFn$_invoke$arity$1(opt));
var iter__5480__auto__ = (function portfolio$ui$canvas$prepare_layout_xs_$_iter__47082(s__47083){
return (new cljs.core.LazySeq(null,(function (){
var s__47083__$1 = s__47083;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__47083__$1);
if(temp__5823__auto__){
var s__47083__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__47083__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__47083__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__47085 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__47084 = (0);
while(true){
if((i__47084 < size__5479__auto__)){
var vec__47099 = cljs.core._nth(c__5478__auto__,i__47084);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47099,(0),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47099,(1),null);
cljs.core.chunk_append(b__47085,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__47109 = state;
var G__47110 = location;
var G__47111 = root_layout;
var G__47112 = source;
var G__47113 = view;
var G__47114 = scenes;
var G__47115 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,i);
var G__47116 = x;
return (portfolio.ui.canvas.prepare_layout_xs.cljs$core$IFn$_invoke$arity$8 ? portfolio.ui.canvas.prepare_layout_xs.cljs$core$IFn$_invoke$arity$8(G__47109,G__47110,G__47111,G__47112,G__47113,G__47114,G__47115,G__47116) : portfolio.ui.canvas.prepare_layout_xs.call(null, G__47109,G__47110,G__47111,G__47112,G__47113,G__47114,G__47115,G__47116));
})(),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(opt)))?new cljs.core.Keyword(null,"height","height",1025178622):new cljs.core.Keyword(null,"width","width",-384071477)),["calc(100% / ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),")"].join('')),new cljs.core.Keyword(null,"offset","offset",296498311),["calc((100% / ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),") * ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),")"].join('')),new cljs.core.Keyword(null,"handle","handle",1538948854),(((i < (n - (1))))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"kind","kind",-717265803),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(opt)))?new cljs.core.Keyword(null,"horizontal","horizontal",2062109475):new cljs.core.Keyword(null,"vertical","vertical",718696748))], null):null)));

var G__47346 = (i__47084 + (1));
i__47084 = G__47346;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__47085),portfolio$ui$canvas$prepare_layout_xs_$_iter__47082(cljs.core.chunk_rest(s__47083__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__47085),null);
}
} else {
var vec__47153 = cljs.core.first(s__47083__$2);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47153,(0),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47153,(1),null);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__47169 = state;
var G__47170 = location;
var G__47171 = root_layout;
var G__47172 = source;
var G__47173 = view;
var G__47174 = scenes;
var G__47175 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,i);
var G__47176 = x;
return (portfolio.ui.canvas.prepare_layout_xs.cljs$core$IFn$_invoke$arity$8 ? portfolio.ui.canvas.prepare_layout_xs.cljs$core$IFn$_invoke$arity$8(G__47169,G__47170,G__47171,G__47172,G__47173,G__47174,G__47175,G__47176) : portfolio.ui.canvas.prepare_layout_xs.call(null, G__47169,G__47170,G__47171,G__47172,G__47173,G__47174,G__47175,G__47176));
})(),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(opt)))?new cljs.core.Keyword(null,"height","height",1025178622):new cljs.core.Keyword(null,"width","width",-384071477)),["calc(100% / ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),")"].join('')),new cljs.core.Keyword(null,"offset","offset",296498311),["calc((100% / ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),") * ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),")"].join('')),new cljs.core.Keyword(null,"handle","handle",1538948854),(((i < (n - (1))))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"kind","kind",-717265803),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(opt)))?new cljs.core.Keyword(null,"horizontal","horizontal",2062109475):new cljs.core.Keyword(null,"vertical","vertical",718696748))], null):null)),portfolio$ui$canvas$prepare_layout_xs_$_iter__47082(cljs.core.rest(s__47083__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core.vector,cljs.core.range.cljs$core$IFn$_invoke$arity$0(),new cljs.core.Keyword(null,"xs","xs",649443341).cljs$core$IFn$_invoke$arity$1(opt)));
})()], null);
} else {
return portfolio.ui.canvas.prepare_layout_pane(state,view,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"pane-id","pane-id",28980857),new cljs.core.Keyword("portfolio.ui.layout","pane-id","portfolio.ui.layout/pane-id",792660767).cljs$core$IFn$_invoke$arity$1(opt),new cljs.core.Keyword(null,"pane-options","pane-options",-1713668629),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([portfolio.ui.canvas.get_tool_defaults(new cljs.core.Keyword(null,"tools","tools",-1241731990).cljs$core$IFn$_invoke$arity$1(view)),opt,portfolio.ui.canvas.get_tool_values(state,new cljs.core.Keyword("portfolio.ui.layout","pane-id","portfolio.ui.layout/pane-id",792660767).cljs$core$IFn$_invoke$arity$1(opt),new cljs.core.Keyword(null,"tools","tools",-1241731990).cljs$core$IFn$_invoke$arity$1(view))], 0)),new cljs.core.Keyword(null,"pane-path","pane-path",-316302892),path,new cljs.core.Keyword(null,"layout-path","layout-path",-654991240),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"layout","layout",-2120940921),source], null),new cljs.core.Keyword(null,"layout","layout",-2120940921),root_layout,new cljs.core.Keyword(null,"config-source","config-source",-1282385545),source,new cljs.core.Keyword(null,"scenes","scenes",-425219404),scenes], null));
}
});
portfolio.ui.canvas.prepare_layout = (function portfolio$ui$canvas$prepare_layout(state,location,view,p__47224,scenes){
var map__47233 = p__47224;
var map__47233__$1 = cljs.core.__destructure_map(map__47233);
var layout = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47233__$1,new cljs.core.Keyword(null,"layout","layout",-2120940921));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47233__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var scenes__$1 = portfolio.ui.canvas.prepare_scenes(state,location,view,layout,scenes);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(portfolio.ui.canvas.prepare_layout_xs(state,location,layout,source,view,scenes__$1,cljs.core.PersistentVector.EMPTY,layout),new cljs.core.Keyword(null,"id","id",-1388402092),(cljs.core.truth_(new cljs.core.Keyword(null,"gallery?","gallery?",-905074488).cljs$core$IFn$_invoke$arity$1(layout))?portfolio.ui.routes.get_id(location):new cljs.core.Keyword(null,"single-scene","single-scene",-30974946)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"height","height",1025178622),"100%"], 0));
});
portfolio.ui.canvas.prepare_canvas_view = (function portfolio$ui$canvas$prepare_canvas_view(state,location,view){
var layout = portfolio.ui.layout.get_current_layout(state);
var map__47253 = new cljs.core.Keyword(null,"current-selection","current-selection",-812715814).cljs$core$IFn$_invoke$arity$1(state);
var map__47253__$1 = cljs.core.__destructure_map(map__47253);
var scenes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47253__$1,new cljs.core.Keyword(null,"scenes","scenes",-425219404));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47253__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47253__$1,new cljs.core.Keyword(null,"target","target",253001721));
return cljs.core.with_meta((function (){var G__47254 = (function (){var temp__5821__auto__ = cljs.core.first(new cljs.core.Keyword(null,"problems","problems",2097327077).cljs$core$IFn$_invoke$arity$1(view));
if(cljs.core.truth_(temp__5821__auto__)){
var error = temp__5821__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"hud","hud",-1987595891),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),error], null)], null);
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(portfolio.ui.canvas.prepare_layout(state,location,view,layout,scenes),new cljs.core.Keyword(null,"panel","panel",-558637456),((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(scenes))) && (cljs.core.seq(new cljs.core.Keyword(null,"addons","addons",-1518903852).cljs$core$IFn$_invoke$arity$1(view)))))?portfolio.ui.canvas.prepare_panel(state,location,cljs.core.first(scenes),new cljs.core.Keyword(null,"addons","addons",-1518903852).cljs$core$IFn$_invoke$arity$1(view)):null));
}
})();
var G__47254__$1 = (cljs.core.truth_((function (){var and__5000__auto__ = new cljs.core.Keyword(null,"docs","docs",-1974280502).cljs$core$IFn$_invoke$arity$1(target);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"collection","collection",-683361892),kind);
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__47254,new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(target),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"docs","docs",-1974280502).cljs$core$IFn$_invoke$arity$1(target)], 0)):G__47254);
if(cljs.core.truth_(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(state))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47254__$1,new cljs.core.Keyword(null,"hud","hud",-1987595891),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"action","action",-811238024),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032)], null)], null)], null),new cljs.core.Keyword(null,"icon","icon",1679606541),(function (){
phosphor.icons.load_icon_BANG_(new cljs.core.Keyword("phosphor.bold","x","phosphor.bold/x",-1069548419),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"xmlns","xmlns",-1862095571),"http://www.w3.org/2000/svg",new cljs.core.Keyword(null,"viewBox","viewBox",-469489477),"0 0 256 256"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),"256",new cljs.core.Keyword(null,"height","height",1025178622),"256",new cljs.core.Keyword(null,"fill","fill",883462889),"none"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"stroke","stroke",1741823555),new cljs.core.Keyword(null,"fill","fill",883462889),new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),new cljs.core.Keyword(null,"y1","y1",589123466),new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),new cljs.core.Keyword(null,"x1","x1",-1863922247),new cljs.core.Keyword(null,"y2","y2",-718691301),new cljs.core.Keyword(null,"x2","x2",-1362513475)],["currentColor","none","round","56","round","24","200","200","56"])], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"stroke","stroke",1741823555),new cljs.core.Keyword(null,"fill","fill",883462889),new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),new cljs.core.Keyword(null,"y1","y1",589123466),new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),new cljs.core.Keyword(null,"x1","x1",-1863922247),new cljs.core.Keyword(null,"y2","y2",-718691301),new cljs.core.Keyword(null,"x2","x2",-1362513475)],["currentColor","none","round","200","round","24","200","56","56"])], null)], null));

return new cljs.core.Keyword("phosphor.bold","x","phosphor.bold/x",-1069548419);
})()
], null),new cljs.core.Keyword(null,"error","error",-978969032),portfolio.ui.canvas.prepare_error(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(state))], null));
} else {
return G__47254__$1;
}
})(),portfolio.ui.canvas.view_impl);
});
portfolio.ui.canvas.view_prepper_QMARK_ = (function portfolio$ui$canvas$view_prepper_QMARK_(tool){
var or__5002__auto__ = (((!((tool == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === tool.portfolio$ui$canvas$protocols$ICanvasToolMiddleware$))))?true:(((!tool.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasToolMiddleware,tool):false)):cljs.core.native_satisfies_QMARK_(portfolio.ui.canvas.protocols.ICanvasToolMiddleware,tool));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return cljs.core.ifn_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(tool),new cljs.core.Symbol("portfolio.ui.canvas.protocols","prepare-view","portfolio.ui.canvas.protocols/prepare-view",-765650856,null)));
}
});
portfolio.ui.canvas.prepare_view = (function portfolio$ui$canvas$prepare_view(view,state,location){
var f = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (f,tool){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$variadic(portfolio.ui.canvas.protocols.prepare_view,tool,f,state,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([location,view], 0));
}),portfolio.ui.canvas.prepare_canvas_view,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.view_prepper_QMARK_,new cljs.core.Keyword(null,"tools","tools",-1241731990).cljs$core$IFn$_invoke$arity$1(view)));
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(state,location,view) : f.call(null, state,location,view));
});
portfolio.ui.canvas.data_impl = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol("portfolio.ui.view","prepare-data","portfolio.ui.view/prepare-data",800392415,null),new cljs.core.Var(function(){return portfolio.ui.canvas.prepare_view;},new cljs.core.Symbol("portfolio.ui.canvas","prepare-view","portfolio.ui.canvas/prepare-view",1102582197,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"portfolio.ui.canvas","portfolio.ui.canvas",1102171045,null),new cljs.core.Symbol(null,"prepare-view","prepare-view",-1617068415,null),"portfolio/ui/canvas.cljs",19,1,247,247,cljs.core.list(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"view","view",-1406440955,null),new cljs.core.Symbol(null,"state","state",-348086572,null),new cljs.core.Symbol(null,"location","location",-838836381,null)], null)),null,(cljs.core.truth_(portfolio.ui.canvas.prepare_view)?portfolio.ui.canvas.prepare_view.cljs$lang$test:null)]))], null);
portfolio.ui.canvas.describe_missing_tool_id = (function portfolio$ui$canvas$describe_missing_tool_id(tool){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"Badly configured canvas tool",new cljs.core.Keyword(null,"message","message",-406056002),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Canvas tool extensions must have an ",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),":id"], null)," or they won't work correctly. Please inspect this tool."], null),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Configuration",new cljs.core.Keyword(null,"data","data",-232669377),portfolio.ui.code.code_str(tool)], null)], null)], null);
});
portfolio.ui.canvas.describe_problem = (function portfolio$ui$canvas$describe_problem(tool,p__47278){
var map__47279 = p__47278;
var map__47279__$1 = cljs.core.__destructure_map(map__47279);
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47279__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47279__$1,new cljs.core.Keyword(null,"message","message",-406056002));
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"Badly configured canvas tool",new cljs.core.Keyword(null,"message","message",-406056002),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),message," ",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),portfolio.ui.code.code_str(data)], null)], null),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Configuration",new cljs.core.Keyword(null,"data","data",-232669377),portfolio.ui.code.code_str(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(tool,new cljs.core.Keyword(null,"problems","problems",2097327077)))], null)], null)], null);
});
portfolio.ui.canvas.create_canvas = (function portfolio$ui$canvas$create_canvas(p__47284){
var map__47288 = p__47284;
var map__47288__$1 = cljs.core.__destructure_map(map__47288);
var tools = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47288__$1,new cljs.core.Keyword(null,"tools","tools",-1241731990));
var addons = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47288__$1,new cljs.core.Keyword(null,"addons","addons",-1518903852));
var layout = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47288__$1,new cljs.core.Keyword(null,"layout","layout",-2120940921));
return cljs.core.with_meta(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("portfolio.ui.canvas","canvas","portfolio.ui.canvas/canvas",1995656155),new cljs.core.Keyword(null,"title","title",636505583),"Canvas",new cljs.core.Keyword(null,"tools","tools",-1241731990),cljs.core.remove.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"problems","problems",2097327077),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092),tools)),new cljs.core.Keyword(null,"addons","addons",-1518903852),addons,new cljs.core.Keyword(null,"layout","layout",-2120940921),(function (){var or__5002__auto__ = layout;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})(),new cljs.core.Keyword(null,"problems","problems",2097327077),cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p1__47283_SHARP_){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.describe_problem,p1__47283_SHARP_),new cljs.core.Keyword(null,"problems","problems",2097327077).cljs$core$IFn$_invoke$arity$1(p1__47283_SHARP_));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([tools], 0)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(portfolio.ui.canvas.describe_missing_tool_id,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092),cljs.core.remove.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"problems","problems",2097327077),tools)))))], null),portfolio.ui.canvas.data_impl);
});

//# sourceMappingURL=portfolio.ui.canvas.js.map
