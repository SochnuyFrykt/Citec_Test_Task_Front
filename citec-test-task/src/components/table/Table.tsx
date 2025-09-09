import React from 'react';
import type {IReportLevel} from "../../types/Report.ts";

interface TableProps {
  reportData: IReportLevel[];
}

export const Table: React.FC<TableProps> = ({ reportData }) => {
  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Отчет по адресообразующим элементам</h3>
      {reportData.map(level => (
        <div key={level.level} style={{ marginBottom: '1rem' }}>
          <h4>{level.levelName} (Уровень {level.level})</h4>
          <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
            <tr>
              <th style={{ padding: '8px', textAlign: 'left' }}>Тип</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Наименование</th>
            </tr>
            </thead>
            <tbody>
            {level.objects.map((obj) => (
              <tr key={obj.id}>
                <td style={{ padding: '8px' }}>{obj.type}</td>
                <td style={{ padding: '8px' }}>{obj.name}</td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};
