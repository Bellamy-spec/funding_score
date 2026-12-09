"""脚本：Excel表格当中的学校信息导出为 jsonl 文件（云开发数据库可直接导入）"""
import openpyxl
import json


def main():
    wb = openpyxl.load_workbook('school_import.xlsx', read_only=True)
    st = wb.active

    school_list = []

    # read_only 模式下用 iter_rows 遍历更稳，min_row=2 跳过表头
    for row in st.iter_rows(min_row=2, values_only=True):
        if not row or not row[0]:      # 跳过空行，学校名为空直接不要
            continue

        school_name = row[0]
        region_belong = row[1] if len(row) > 1 else None
        manager_phone = row[2] if len(row) > 2 else None

        school_obj = {
            'school_name': school_name,
            'region_belong': region_belong or '',
            'manager_phone': manager_phone or '',   # None → 空串，避免入库成 null
            'manager_openid': '',
            'gc_include': [],
        }
        school_list.append(school_obj)

    wb.close()

    # 关键：encoding='utf-8'，且逐行写出 JSONL
    with open('school_info.json', 'w', encoding='utf-8') as f:
        for obj in school_list:
            f.write(json.dumps(obj, ensure_ascii=False) + '\n')

    print(f'导出完成，共 {len(school_list)} 条记录')


if __name__ == '__main__':
    main()