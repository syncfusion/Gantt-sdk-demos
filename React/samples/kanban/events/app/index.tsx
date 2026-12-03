import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from "react";
import { extend } from '@syncfusion/ej2-base';
import { KanbanComponent, ColumnsDirective, ColumnDirective, CardRenderedEventArgs, CardClickEventArgs } from "@syncfusion/ej2-react-kanban";
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';



/**
 * Kanban Events sample
 */
export class Events extends SampleBase<{}, {}> {
    private data: Object[] = extend([], (dataSource as { [key: string]: Object }).kanbanData, null, true) as Object[];
    private onClear(): void {
        document.getElementById('EventLog').innerHTML = '';
    }
    private OnCreate(): void {
        this.appendElement('Kanban <b>Load</b> event called<hr>');
    }
    private OnActionBegin(): void {
        this.appendElement('Kanban <b>Action Begin</b> event called<hr>');
    }
    private OnActionComplete(): void {
        this.appendElement('Kanban <b>Action Complete</b> event called<hr>');
    }
    private OnActionFailure(): void {
        this.appendElement('Kanban <b>Action Failure</b> event called<hr>');
    }
    private OnDataBinding(): void {
        this.appendElement('Kanban <b>Data Binding</b> event called<hr>');
    }
    private OnDataBound(): void {
        this.appendElement('Kanban <b>Data Bound</b> event called<hr>');
    }
    private OnCardRendered(args: CardRenderedEventArgs): void {
        this.appendElement('Kanban - ' + (args.data as { [key: string]: Object }).Id + ' - <b>Card Rendered</b> event called<hr>');
    }
    private OnQueryCellInfo(): void {
        this.appendElement('Kanban <b>Query Cell Info</b> event called<hr>');
    }
    private OnCardClick(args: CardClickEventArgs): void {
        this.appendElement('Kanban - ' + (args.data as { [key: string]: Object }).Id + ' - <b>Card Click</b> event called<hr>');
    }
    private OnCardDoubleClick(args: CardClickEventArgs): void {
        this.appendElement('Kanban - ' + (args.data as { [key: string]: Object }).Id + ' - <b>Card Double Click</b> event called<hr>');
    }
    private OnDragStart(): void {
        this.appendElement('Kanban <b>Drag Start</b> event called<hr>');
    }
    private OnDrag(): void {
        this.appendElement('Kanban <b>Drag</b> event called<hr>');
    }
    private OnDragStop(): void {
        this.appendElement('Kanban <b>Drag Stop</b> event called<hr>');
    }
    private appendElement(html: string): void {
        let span: HTMLElement = document.createElement('span');
        span.innerHTML = html;
        let log: HTMLElement = document.getElementById('EventLog');
        log.insertBefore(span, log.firstChild);
    }

    public render(): JSX.Element {
        return (
            <div className='kanban-control-section'>
                <div className='col-lg-8 control-section'>
                    <div className='control-wrapper'>
                        <KanbanComponent id="kanban" keyField="Status" dataSource={this.data} swimlaneSettings={{ keyField: "Assignee" }}
                            cardSettings={{ contentField: "Summary", headerField: "Id" }} created={this.OnCreate.bind(this)} actionBegin={this.OnActionBegin.bind(this)}
                            actionComplete={this.OnActionComplete.bind(this)} actionFailure={this.OnActionFailure.bind(this)} dataBinding={this.OnDataBinding.bind(this)} dataBound={this.OnDataBound.bind(this)}
                            cardRendered={this.OnCardRendered.bind(this)} queryCellInfo={this.OnQueryCellInfo.bind(this)} cardClick={this.OnCardClick.bind(this)} cardDoubleClick={this.OnCardDoubleClick.bind(this)}
                            dragStart={this.OnDragStart.bind(this)} drag={this.OnDrag.bind(this)} dragStop={this.OnDragStop.bind(this)}>
                            <ColumnsDirective>
                                <ColumnDirective headerText="To Do" keyField="Open" allowToggle={true}  />
                                <ColumnDirective headerText="In Progress" keyField="InProgress" allowToggle={true}  />
                                <ColumnDirective headerText="Done" keyField="Close" allowToggle={true}  />
                            </ColumnsDirective>
                        </KanbanComponent>
                    </div>
                </div>
                <div className='col-lg-4 property-section'>
                    <PropertyPane title='Event Trace'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                                <tr >
                                    <td>
                                        <div className='eventarea'>
                                            <span className='EventLog' id='EventLog'></span>
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '30%' }}>
                                        <div className='evtbtn'>
                                            <ButtonComponent title='Clear' onClick={this.onClear.bind(this)}>Clear</ButtonComponent>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
            </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Events />);