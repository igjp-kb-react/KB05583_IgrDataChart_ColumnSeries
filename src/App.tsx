import {
  IgrDataChart,
  IgrCategoryXAxis,
  IgrNumericYAxis,
  IgrColumnSeries,
  IgrDataToolTipLayer,
} from "@infragistics/igniteui-react-charts";

const populations = [
  { Year: "1920", Population: 55963053 },
  { Year: "1930", Population: 64450005 },
  { Year: "1940", Population: 73114308 },
  { Year: "1950", Population: 84114574 },
  { Year: "1960", Population: 94301623 },
  { Year: "1970", Population: 104665171 },
  { Year: "1980", Population: 117060396 },
  { Year: "1990", Population: 123611167 },
  { Year: "2000", Population: 126925843 },
  { Year: "2010", Population: 128057352 },
];

export const App = () => {
  return (
    <div style={{ maxWidth: 800, padding: 24, margin: "auto", textAlign: "center" }}>
      <IgrDataChart width="100%" height="300px" dataSource={populations}>
        <IgrCategoryXAxis name="xAxis" label="Year" />
        <IgrNumericYAxis name="yAxis" minimumValue={0} title="人口" />
        <IgrColumnSeries
          name="series1"
          title="人口"
          xAxisName="xAxis"
          yAxisName="yAxis"
          valueMemberPath="Population"
        />
        <IgrDataToolTipLayer name="tooltips" />
      </IgrDataChart>
      <div>*データソース: 総務省 平成27年国勢調査 最終報告書「日本の人口・世帯」統計表 より</div>
    </div>
  );
};
