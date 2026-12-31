import{r as s,j as e}from"./iframe-Akyif_kJ.js";import{a as t,T as P}from"./TablePagination-BAnMPFB9.js";import{T as l}from"./Table-BwQgFvDM.js";import{T as d}from"./TableRow-CqBBhDEf.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-D3D-CD0-.js";import"./memoTheme-qmxIQ4vo.js";import"./styled-BZWw2CFZ.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-Bac-ghOS.js";import"./useSlot-Drtt_zIu.js";import"./mergeSlotProps-C33r8Mqn.js";import"./useForkRef-DTT5PF9b.js";import"./KeyboardArrowRight-BNF7VHr4.js";import"./createSvgIcon-ChsBgcwG.js";import"./SvgIcon-3tfi4tUo.js";import"./PaginationItem-D81GVSFo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Q09GQk8h.js";import"./useTimeout-BtGpDnrK.js";import"./TransitionGroupContext-WkQj1cvZ.js";import"./useEventCallback-DfQMfYJx.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-B31PN2aj.js";import"./CircularProgress-BVi2wpTV.js";import"./OutlinedInput-Bjw2rcy7.js";import"./useFormControl-Cqwu2H0L.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-DPYkgg28.js";import"./List-B55wK5h3.js";import"./SelectFocusSourceContext-CNbsO8QP.js";import"./useSlotProps-J2hObZn_.js";import"./Popover-BWBoi7D4.js";import"./Portal-DjC2crGS.js";import"./useTheme-CU-m3mq5.js";import"./utils-CEepg3ir.js";import"./getReactElementRef-pzpRJrnL.js";import"./mergeSlotProps-DmVl7F0Y.js";import"./Modal-BvzS5kuj.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BhA8IW4H.js";import"./Fade-Cn2AzItT.js";import"./Paper-xQE2rAlv.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-W4THulFY.js";import"./useControlled-Ckn8xOEF.js";import"./index-mk8DV2VX.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-za3bAn3B.js";import"./index-zofblyTf.js";import"./index-MVgG_W0q.js";import"./index-DZvU3Hu2.js";import"./Tooltip-L3NiaF3l.js";import"./Button-BDDhK6_u.js";import"./index-C9AslKut.js";import"./Box-D7_P3ttj.js";import"./Grid-DveAs5KW.js";import"./isMuiElement-DKkcxK9i.js";import"./styled-DvPHQ18W.js";import"./Stack-CrsDj4tD.js";import"./Container-CGGhhqdu.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C6kLYScR.js";import"./FormHelperText-C2bpraZW.js";import"./FormControlLabel-puxzIniE.js";import"./Typography-FySsQQB0.js";import"./Switch-B-V6wr3h.js";import"./SwitchBase-CVgg4ph0.js";import"./Radio-ogE8CeGu.js";import"./RadioGroup-nA7bEaip.js";import"./FormGroup-C6qQA778.js";import"./Divider-CDgpM1yM.js";import"./Table-BUON_vhl.js";import"./TableRow-DKxWXlcn.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
