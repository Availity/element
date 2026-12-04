import{r as s,j as e}from"./iframe-DEwNl1IT.js";import{a as t,T as P}from"./TablePagination-B1gAWCZF.js";import{T as l}from"./Table-CRX3aKs7.js";import{T as d}from"./TableRow-CdFgJxR2.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-BAwWnYed.js";import"./memoTheme-C6aXkHSj.js";import"./styled-DdHYw6NL.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-BYJ2Nf7i.js";import"./useSlot-XIS2BuMi.js";import"./mergeSlotProps-GV2bM70s.js";import"./useForkRef-a_yXsRRH.js";import"./KeyboardArrowRight-C9uIvCmO.js";import"./createSvgIcon--xgfodYY.js";import"./SvgIcon-BmZDOV7P.js";import"./PaginationItem-D6Wb-zNv.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-QS9N4iZe.js";import"./useTimeout-Bqzidk-z.js";import"./TransitionGroupContext-r6ENrZua.js";import"./useEventCallback-D7_boqTZ.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-RkphIPYI.js";import"./CircularProgress-De-WjXIH.js";import"./OutlinedInput-xh7SGWO0.js";import"./useFormControl-M5_Rt5a-.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-DfYQ78dx.js";import"./List-BnXEh5U5.js";import"./SelectFocusSourceContext-BPAMHTrr.js";import"./useSlotProps-BhFa_Mle.js";import"./Popover-B2QNnhfQ.js";import"./Portal-1f_d1lX5.js";import"./useTheme-CeJBKDgs.js";import"./utils-DNZV8bY7.js";import"./getReactElementRef-CWyjPX9r.js";import"./mergeSlotProps-Cp_hEXnt.js";import"./Modal-B5Ho5yv3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-HkbMVcKW.js";import"./Fade-BsxdgwrO.js";import"./Paper-BocgvzFt.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-CygdYZME.js";import"./useControlled-Cb-TnRBP.js";import"./index-Bmk50wQa.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-CuTfK_JH.js";import"./index-hKJYi9i0.js";import"./index-MVgG_W0q.js";import"./index-DTc40CnK.js";import"./Tooltip-BeL3erH5.js";import"./Button-CMbTLkUB.js";import"./index-AiP6uNAS.js";import"./Box-DQU2eVjh.js";import"./Grid-CNNmiLPu.js";import"./isMuiElement-DQNYUH2B.js";import"./styled-CvUbM0bz.js";import"./Stack-BdH_g2KO.js";import"./Container-CH-DVXBq.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C45lTTAU.js";import"./FormHelperText-KGtu49wu.js";import"./FormControlLabel-DzJdfFif.js";import"./Typography-CyI4pVrr.js";import"./Switch-DK0mbo1d.js";import"./SwitchBase-CtwR39a7.js";import"./Radio-DI3GyzGD.js";import"./RadioGroup-CzcE3jJL.js";import"./FormGroup-Cytd0jkc.js";import"./Divider-DcUUqedo.js";import"./Table-LMhQf7l1.js";import"./TableRow-DbiZCxSl.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
