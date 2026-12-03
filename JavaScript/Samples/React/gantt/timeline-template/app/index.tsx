import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, ColumnsDirective, ColumnDirective, SplitterSettingsModel, LabelSettingsModel, TimelineSettingsModel } from '@syncfusion/ej2-react-gantt';
import { Internationalization } from '@syncfusion/ej2-base';
import { timelineTemplateData } from '../data';
import { SampleBase } from './sample-base';

export class TimelineTemplate extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    child: 'subtasks'
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 1
  };
  public labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName',
  };
  // Create an Internationalization instance
  public intlObj = new Internationalization();
  public ganttInstance: GanttComponent;
  public weekDate(dateString) {
    const date = this.ganttInstance.locale === 'ar' ? this.parseArabicDate(dateString) : this.parseDateString(dateString);
    return this.intlObj.formatDate(date, { skeleton: 'E' });
  };

  public formatDate(dateString) {
    const date = this.ganttInstance.locale === 'ar' ? this.parseArabicDate(dateString) : this.parseDateString(dateString);
    return this.intlObj.formatDate(date, { skeleton: 'd' });
  };

  public imageString(date) {
    const imageDate = this.ganttInstance.locale === 'ar' ? this.parseArabicDate(date) : this.parseDateString(date);
    return `https://ej2.syncfusion.com/react/demos/src/gantt/images/${imageDate.getDay()}.svg`;
  };

  public convertArabicNumeralsToWestern = (arabicNumerals: any) => {
    const arabicToWesternMap: { [key: string]: string }  = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9' };
    return arabicNumerals.replace(/[\u0660-\u0669]/g, (match: string) => arabicToWesternMap[match]);
  };

  public parseArabicDate = (arabicDateString: any) => {
    // To convert the 'arabicDateString' Arabic Date to ISO Date format
    const normalizedDate = this.convertArabicNumeralsToWestern(arabicDateString);
    const parts = normalizedDate.split('/'); // Assuming "DD/MM/YYYY" format
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Months are zero-based
    const year = parseInt(parts[2], 10);
    return new Date(year, month, day);
  };

  public parseDateString = (dateString: any) => {
    // Check if the date string is in the format "DD.MM.YYYY"
    if (dateString.includes('.')) {
      const parts = dateString.split('.');
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year = parseInt(parts[2], 10);
      return new Date(year, month, day);
    }
    // Fallback to default date parsing
    return new Date(dateString);
  }
  public timelineSettings: TimelineSettingsModel = {
    topTier: {
      unit: 'Day',
    },
    timelineUnitSize: 200,
  };
  timelineTemplate = (props): any => {
    if (props.tier === 'topTier') {
      return (<div
        className="e-header-cell-label e-gantt-top-cell-text"
        style={{
          width: '100%',
          fontWeight: 'bold',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
        title={props.date}
      >
        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column'
        }}>
          <div style={{
            lineHeight: 'initial',
            fontWeight: 'normal'
          }}>{this.weekDate(props.date)}</div>
          <div style={{
            lineHeight: 'normal',
            paddingTop: '5px',
            paddingBottom: '2px',
            fontWeight: 'normal'
          }}>{this.formatDate(props.date)}</div>
          <div style={{
            width: '20px',
            height: '20px',
            lineHeight: 'normal'
          }}>
            <img style={{
              width: '100%',
              height: '100%'
            }} src={this.imageString(props.date)} />
          </div>
        </div>
      </div>)
    }

  }
  public projectStartDate: Date = new Date('03/29/2025 01:00:00 PM');
  public projectEndDate: Date = new Date('04/23/2025');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='TimelineTemplate' ref={gantt => this.ganttInstance = gantt} dataSource={timelineTemplateData} highlightWeekends={true}
            splitterSettings={this.splitterSettings}
            taskFields={this.taskFields} height='650px' taskbarHeight={25} rowHeight={46} labelSettings={this.labelSettings}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate} timelineSettings={this.timelineSettings}
            timelineTemplate={this.timelineTemplate} treeColumnIndex={1}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' visible={false}></ColumnDirective>
              <ColumnDirective field='TaskName' width={300}></ColumnDirective>
              <ColumnDirective field='StartDate'></ColumnDirective>
              <ColumnDirective field='EndDate' ></ColumnDirective>
              <ColumnDirective field='Duration' ></ColumnDirective>
              <ColumnDirective field='Progress' ></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Selection, DayMarkers]} />
          </GanttComponent>
        </div>
      </div>
    );
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<TimelineTemplate />);