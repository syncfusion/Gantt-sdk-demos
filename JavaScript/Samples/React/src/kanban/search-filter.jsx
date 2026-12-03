import * as React from "react";
import { extend } from '@syncfusion/ej2-base';
import { KanbanComponent, ColumnsDirective, ColumnDirective } from "@syncfusion/ej2-react-kanban";
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { Query } from '@syncfusion/ej2-data';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from '../common/sample-base';
import './search-filter.css';
import * as dataSource from './datasource.json';
import { PropertyPane } from '../common/property-pane';
/**
 * Kanban Search Filter sample
 */
export class SearchFilter extends SampleBase {
    data = extend([], dataSource.kanbanData, null, true);
    kanbanObj;
    priorityObj;
    textBoxObj;
    statusObj;
    priorityData = ['None', 'High', 'Normal', 'Low'];
    statusData = [
        { id: 'None', value: 'None' },
        { id: 'To Do', value: 'Open' },
        { id: 'In Progress', value: 'InProgress' },
        { id: 'Testing', value: 'Testing' },
        { id: 'Done', value: 'Close' }
    ];
    value = 'None';
    fields = { text: 'id', value: 'value' };
    prioritySelect(args) {
        let filterQuery = new Query();
        if (args.itemData.value !== 'None') {
            filterQuery = new Query().where('Priority', 'equal', args.itemData.value);
        }
        this.statusObj.value = 'None';
        this.kanbanObj.query = filterQuery;
    }
    ;
    statusSelect(args) {
        let filterQuery = new Query();
        if (args.itemData.value !== 'None') {
            filterQuery = new Query().where('Status', 'equal', args.itemData.value);
        }
        this.priorityObj.value = 'None';
        this.kanbanObj.query = filterQuery;
    }
    ;
    searchClick(e) {
        let searchValue = e.value;
        let searchQuery = new Query();
        if (searchValue !== '') {
            searchQuery = new Query().search(searchValue, ['Id', 'Summary'], 'contains', true);
        }
        this.kanbanObj.query = searchQuery;
    }
    ;
    resetClick() {
        document.getElementById('search_text').value = '';
        this.reset();
    }
    ;
    onFocus(e) {
        if (e.target.value === '') {
            this.reset();
        }
    }
    reset() {
        this.priorityObj.value = 'None';
        this.statusObj.value = 'None';
        this.kanbanObj.query = new Query();
    }
    render() {
        return (<div className='kanban-control-section'>
                <div className='col-lg-9 control-section'>
                    <div className='control-wrapper'>
                        <KanbanComponent id="kanban" ref={(kanban) => { this.kanbanObj = kanban; }} keyField="Status" dataSource={this.data} cardSettings={{ contentField: "Summary", headerField: "Id" }} swimlaneSettings={{ keyField: "Assignee" }}>
                            <ColumnsDirective>
                                <ColumnDirective headerText="To Do" keyField="Open"/>
                                <ColumnDirective headerText="In Progress" keyField="InProgress"/>
                                <ColumnDirective headerText="Testing" keyField="Testing"/>
                                <ColumnDirective headerText="Done" keyField="Close"/>
                            </ColumnsDirective>
                        </KanbanComponent>
                    </div>
                </div>
                <div className="col-lg-3 property-section" id="searchFilterProperty">
                    <PropertyPane title="Filtering">
                        <table className="e-filter-table">
                            <tbody>
                            <tr>
                                <td className="e-filter-label">
                                    <div>Priority</div>
                                </td>
                                <td>
                                    <div>
                                        <DropDownListComponent id='priority_filter' ref={(kanban) => { this.priorityObj = kanban; }} dataSource={this.priorityData} select={this.prioritySelect.bind(this)} value={this.value} placeholder='Select a priority'></DropDownListComponent>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className="e-filter-label">
                                    <div>Status</div>
                                </td>
                                <td>
                                    <DropDownListComponent id='status_filter' ref={(kanban) => { this.statusObj = kanban; }} dataSource={this.statusData} select={this.statusSelect.bind(this)} value={this.value} fields={this.fields} placeholder='Select a status'></DropDownListComponent>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                        <p className="property-panel-header" style={{ width: '100%', padding: '22px 0 0 0' }}>Searching</p>
                        <div className="filtering property-panel-content">
                            <table className="e-filter-table">
                                <tbody>
                                <tr>
                                    <td>
                                        <div>
                                        <TextBoxComponent id="search_text" ref={(kanban) => { this.textBoxObj = kanban; }} showClearButton={true} placeholder="Enter search text" onFocus={this.onFocus.bind(this)} input={this.searchClick.bind(this)}/>
                                        </div>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                            <div className='e-reset-button'>
                                <ButtonComponent id='reset_filter' className="e-btn" onClick={this.resetClick.bind(this)}>Reset</ButtonComponent>
                            </div>
                        </div>
                    </PropertyPane>
                </div>
                <div id="action-description">
                    <p>
                       This sample demonstrates the filtering and searching capabilities of the Kanban component, enabling users to quickly locate and organize cards based on specific criteria.
                    </p>
                </div>
                <div id="description">
                        <p>
                            This sample demonstrates how to filter and search cards in the Kanban component using the <a href="https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#query" target="_blank">query</a> property. The query API can be used to display specific cards based on custom filtering and search criteria.
                        </p>
                        <ul>
                            <li>
                                The <code>where</code> method is used to filter cards based on field values such as <strong>Priority</strong> and <strong>Status</strong>.
                            </li>
                            <li>
                                The <code>search</code> method is used to locate cards by matching text across the <code>Id</code> and <code>Summary</code> fields.
                            </li>
                        </ul>
                        <p>
                            The reset option clears the applied filters and search criteria by restoring the Kanban
                            <code>query</code> to a new <code>Query</code> instance, displaying all cards on the board.
                        </p>
                        <p>
                        More information on the Essential<sup>®</sup> JS2 Kanban board can be found in this <a href="https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#query" target="_blank">query</a> documentation section.
                    </p>
                    <p>
	                    Looking for the full React Kanban component overview, features, pricing and documentation?
                        Visit the <a href="https://www.syncfusion.com/gantt-sdk/react-kanban-board" target="_blank">React Kanban</a> page.
                    </p>
                </div>
            </div>);
    }
}
