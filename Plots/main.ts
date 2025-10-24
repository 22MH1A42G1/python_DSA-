type ExpectedType = PlotlyVisualizationData;

type PlotlyVisualizationData = {
	kind: {
		plotly: true;
	};
	/**
	 * Expecting Plotly.Data[] (https://github.com/DefinitelyTyped/DefinitelyTyped/blob/795ce172038dbafcb9cba030d637d733a7eea19c/types/plotly.js/index.d.ts#L1036)
	 */
	data: ({
		text?: string | (string)[];
		xaxis?: string;
		yaxis?: string;
		x?: (string | number | null)[] | ((string | number | null)[])[];
		y?: (string | number | null)[] | ((string | number | null)[])[];
		z?: (string | number | null)[] | ((string | number | null)[])[];
		cells?: {
			values: ((string | number | null)[] | ((string | number | null)[])[])[];
		};
		header?: {
			values: (string | number | null)[] | ((string | number | null)[])[];
		};
		domain?: {
			x: (number)[];
			y: (number)[];
		};
		type?: "bar" | "box" | "candlestick" | "choropleth" | "contour" | "heatmap" | "histogram" | "indicator" | "mesh3d" | "ohlc" | "parcoords" | "pie" | "pointcloud" | "scatter" | "scatter3d" | "scattergeo" | "scattergl" | "scatterpolar" | "scatterternary" | "sunburst" | "surface" | "treemap" | "waterfall" | "funnel" | "funnelarea" | "scattermapbox" | "table";
		mode?: "lines" | "markers" | "text" | "lines+markers" | "text+markers" | "text+lines" | "text+lines+markers" | "none" | "gauge" | "number" | "delta" | "number+delta" | "gauge+number" | "gauge+number+delta" | "gauge+delta";
	})[];
	/**
	 * Expecting Partial<Plotly.Layout> (https://github.com/DefinitelyTyped/DefinitelyTyped/blob/795ce172038dbafcb9cba030d637d733a7eea19c/types/plotly.js/index.d.ts#L329)
	 */
	layout?: {
		title?: string;
	};
};