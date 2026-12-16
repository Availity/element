import{r as s,j as e}from"./iframe-B384aPez.js";import{a as t,T as P}from"./TablePagination-xvzPdeq2.js";import{T as l}from"./Table--UcgtuOk.js";import{T as d}from"./TableRow-6F1w8v44.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-CtbyyxVe.js";import"./memoTheme-CcMT2Bsm.js";import"./styled-BJ9zdqdj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-C_EXJavn.js";import"./useSlot-Byh22vPl.js";import"./mergeSlotProps-DrlQcDyE.js";import"./useForkRef-DyLv1rkU.js";import"./KeyboardArrowRight-B-KOSKVb.js";import"./createSvgIcon-j9GN7y5f.js";import"./SvgIcon-BNDI0jxQ.js";import"./PaginationItem-DWxxLEjG.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DgeXloZi.js";import"./useTimeout-CtiSBrQy.js";import"./TransitionGroupContext-Byup8raJ.js";import"./useEventCallback-BADunhPx.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-Dckbvkm0.js";import"./CircularProgress-BrPoROwM.js";import"./OutlinedInput-BWn67iEV.js";import"./useFormControl-DSKynERT.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-okrLCVNo.js";import"./List-06DRYawv.js";import"./SelectFocusSourceContext-CoP4xxWT.js";import"./useSlotProps-CTuL-zkT.js";import"./Popover-B1VrT_Y6.js";import"./Portal-DPDutv59.js";import"./useTheme-ww1U2TY_.js";import"./utils-CYWGzmHR.js";import"./getReactElementRef-CYknutzo.js";import"./mergeSlotProps-DMUcmqIT.js";import"./Modal-Ch8SZg7K.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Dar7RSE6.js";import"./Fade-BU0hCqrn.js";import"./Paper-BkjVUc9U.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-ClbUQzd-.js";import"./useControlled-BI7nF9xB.js";import"./index-eIAed0hV.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-hO2aMgrX.js";import"./index-NQcJqDu6.js";import"./index-MVgG_W0q.js";import"./index-BSgWfHIy.js";import"./Tooltip-BpIyHHMH.js";import"./Button-DCvkBzCO.js";import"./index-DzxUvaL6.js";import"./Box-Bbz5TbDq.js";import"./Grid-CL3Td84G.js";import"./isMuiElement-DqgVtJFE.js";import"./styled-CMtRWN-Q.js";import"./Stack-CF1xKPh8.js";import"./Container-ChE1aILn.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LI1C2qyQ.js";import"./FormHelperText-BwbuBPed.js";import"./FormControlLabel-DE4bWPPB.js";import"./Typography-DtKovb68.js";import"./Switch-pwgdLWSq.js";import"./SwitchBase-BemqEY2S.js";import"./Radio-1jy8e7Nh.js";import"./RadioGroup-DCZofUsT.js";import"./FormGroup-CpGh1Ijl.js";import"./Divider-BmYk4NJ3.js";import"./Table-ClfYdeS8.js";import"./TableRow-Utklc_51.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => {
    const [page, setPage] = useState(args.page);
    useEffect(() => {
      setPage(args.page);
    }, [args.page]);
    return <TablePagination {...args} page={page} onPageChange={(event, page) => {
      setPage(page);
    }} />;
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => {
    const [page, setPage] = useState(args.page);
    useEffect(() => {
      setPage(args.page);
    }, [args.page]);
    return <Table role="presentation">
        <TableFooter>
          <TableRow>
            <TablePagination {...args} page={page} onPageChange={(event, page) => {
            setPage(page);
          }} />
          </TableRow>
        </TableFooter>
      </Table>;
  },
  args: {
    component: undefined
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => <TablePagination {...args} />,
  args: {
    rowsPerPageOptions: []
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => <TablePagination {...args} />,
  args: {
    rowsPerPage: -1,
    rowsPerPageOptions: [-1]
  }
}`,...n.parameters?.docs?.source}}};const Nr=["_TablePagination","_AsPartOfTable","_FixedRowsPerPage","_ShowAll"];export{p as _AsPartOfTable,i as _FixedRowsPerPage,n as _ShowAll,a as _TablePagination,Nr as __namedExportsOrder,Mr as default};
