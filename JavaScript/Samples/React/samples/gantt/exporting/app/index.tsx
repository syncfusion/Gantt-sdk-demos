import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, Toolbar, ExcelExport, PdfExport, ColumnsDirective, ColumnDirective, PdfExportProperties, DayMarkers, TimelineSettingsModel, ResourceFieldsModel, GridLine, ToolbarItem, SplitterSettingsModel, LabelSettingsModel } from '@syncfusion/ej2-react-gantt';
import { editingData, editingResources } from '../data';
import { SampleBase } from './sample-base';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';

export class Exporting extends SampleBase<{}, {}> {
  private ganttInstance: GanttComponent;
  public isFitToWidth: any;
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentId',
    resourceInfo: 'resources'
  };
  public resourceFields: ResourceFieldsModel = {
    id: 'resourceId',
    name: 'resourceName'
  };
  public splitterSettings: SplitterSettingsModel = {
    position: "35%"
  };
  public projectStartDate: Date = new Date('03/26/2025');
  public projectEndDate: Date = new Date('09/01/2025');
  public gridLines: GridLine = 'Both';
  public toolbar: ToolbarItem[] = ['ExcelExport', 'CsvExport', 'PdfExport'];
  public timelineSettings: TimelineSettingsModel = {
    topTier: {
      unit: 'Week',
      format: 'MMM dd, y',
    },
    bottomTier: {
      unit: 'Day',
    },
  };
  public labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  public toolbarClick(args: ClickEventArgs): void {
    if (args.item.id === "GanttExport_excelexport") {
      this.ganttInstance.excelExport();
    }
    else if (args.item.id === "GanttExport_csvexport") {
      this.ganttInstance.csvExport();
    }
    else if (args.item.id === "GanttExport_pdfexport") {
      var exportProperties: PdfExportProperties = {
        fitToWidthSettings: {
          isFitToWidth: this.isFitToWidth,
        }
      };
      this.ganttInstance.pdfExport(exportProperties);
    }
  }


  componentDidMount() {
    this.checkHighContrastMode();
  }

  checkHighContrastMode() {
    // Check if body has fluent2-highcontrast, fluent2-dark, or fluent2 class
    const themes = ['fluent2-highcontrast', 'fluent2-dark', 'fluent2'];
    const isHighContrast = themes.some(theme => document.body.classList.contains(theme));
    if (isHighContrast) {
      const labelElement = document.getElementById('exported');
      if (labelElement) {
        labelElement.style.padding = '5px';
      }
    }
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='GanttExport' ref={gantt => this.ganttInstance = gantt} dataSource={editingData} dateFormat={'MMM dd, y'}
            treeColumnIndex={1} allowExcelExport={true} allowPdfExport={true} allowSelection={true} showColumnMenu={false} highlightWeekends={true}
            allowUnscheduledTasks={true} projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate} splitterSettings={this.splitterSettings}
            taskFields={this.taskFields} timelineSettings={this.timelineSettings} labelSettings={this.labelSettings} toolbarClick={this.toolbarClick.bind(this)}
            height='650px' taskbarHeight={25} rowHeight={46} gridLines={this.gridLines} toolbar={this.toolbar} resourceFields={this.resourceFields} resources={editingResources}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80'></ColumnDirective>
              <ColumnDirective field='TaskName' width='250'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Selection, Toolbar, ExcelExport, PdfExport, DayMarkers]} />
          </GanttComponent>
        </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Exporting />);